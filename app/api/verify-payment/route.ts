import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { templates } from '@/app/data/templates';
import { createUnlockToken } from '@/app/lib/paymentToken';
import { getMongoClient } from '@/app/utils/mongodb';

export async function POST(request: Request) {
  try {
    const {
      templateId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = await request.json();

    const parsedTemplateId = Number(templateId);
    const template = templates.find((t) => t.id === parsedTemplateId);

    if (!template) {
      return NextResponse.json({ verified: false, error: 'Invalid template ID' }, { status: 400 });
    }

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { verified: false, error: 'Missing payment parameters' },
        { status: 400 }
      );
    }

    const key_secret = process.env.RAZORPAY_KEY_SECRET;

    if (!key_secret) {
      if (process.env.NODE_ENV === 'production') {
        return NextResponse.json(
          { verified: false, error: 'Payment verification is not configured' },
          { status: 503 }
        );
      }

      if (!String(razorpay_order_id).startsWith('order_mock_')) {
        return NextResponse.json(
          { verified: false, error: 'Invalid mock order ID' },
          { status: 400 }
        );
      }

      const unlockToken = createUnlockToken({
        templateId: parsedTemplateId,
        orderId: razorpay_order_id,
        paymentId: razorpay_payment_id,
      });

      return NextResponse.json({ verified: true, mode: 'mock', unlockToken });
    }

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac('sha256', key_secret)
      .update(body)
      .digest('hex');

    const expectedBuf = Buffer.from(expectedSignature, 'utf8');
    const receivedBuf = Buffer.from(String(razorpay_signature), 'utf8');
    const isValid =
      expectedBuf.length === receivedBuf.length &&
      crypto.timingSafeEqual(expectedBuf, receivedBuf);

    if (!isValid) {
      console.error('[verify-payment] Signature mismatch for order:', razorpay_order_id);
      return NextResponse.json(
        { verified: false, error: 'Payment verification failed. Signature mismatch.' },
        { status: 400 }
      );
    }

    // Record verified payment in MongoDB if configured
    try {
      const client = await getMongoClient();
      if (client) {
        const db = client.db(process.env.MONGODB_DB_NAME || 'biodata_maker');
        await db.collection('payments').insertOne({
          templateId: template.id,
          templateName: template.name,
          amount: template.price || 0,
          razorpayOrderId: razorpay_order_id,
          razorpayPaymentId: razorpay_payment_id,
          verifiedAt: new Date(),
        });
      }
    } catch (dbErr) {
      console.error('[verify-payment] Failed to log payment to MongoDB:', dbErr);
    }

    const unlockToken = createUnlockToken({
      templateId: parsedTemplateId,
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
    });

    return NextResponse.json({ verified: true, unlockToken });
  } catch (error) {
    console.error('[verify-payment] Error:', error);
    return NextResponse.json(
      { verified: false, error: 'Internal server error during verification' },
      { status: 500 }
    );
  }
}
