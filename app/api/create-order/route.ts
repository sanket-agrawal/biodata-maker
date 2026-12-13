import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';
import { templates } from '@/app/data/templates';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const templateId = Number(body?.templateId);

    const template = templates.find((t) => t.id === templateId);
    if (!template) {
      return NextResponse.json({ error: 'Invalid template selected' }, { status: 400 });
    }

    if (template.free || !template.price || template.price <= 0) {
      return NextResponse.json({ error: 'Template is free and does not require payment' }, { status: 400 });
    }

    const amount = template.price;
    const currency = 'INR';

    const key_id = process.env.RAZORPAY_KEY_ID;
    const key_secret = process.env.RAZORPAY_KEY_SECRET;

    if (!key_id || !key_secret) {
      if (process.env.NODE_ENV === 'production') {
        return NextResponse.json(
          { error: 'Payment gateway is not configured' },
          { status: 503 }
        );
      }

      console.warn('[create-order] Razorpay keys missing in development; returning mock order');
      return NextResponse.json({
        id: 'order_mock_' + Math.random().toString(36).substring(2, 10),
        currency,
        amount: amount * 100,
        status: 'created',
        mode: 'mock',
      });
    }

    const razorpay = new Razorpay({
      key_id,
      key_secret,
    });

    const order = await razorpay.orders.create({
      amount: amount * 100, // paisa
      currency,
      receipt: `tpl_${template.id}_${Date.now()}`,
      notes: {
        templateId: String(template.id),
        templateName: template.name,
      },
    });

    return NextResponse.json(order);
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ error: 'Error creating order' }, { status: 500 });
  }
}
