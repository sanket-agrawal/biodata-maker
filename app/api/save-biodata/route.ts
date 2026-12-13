import { NextResponse } from 'next/server';
import { getMongoClient } from '@/app/utils/mongodb';
import { verifyUnlockToken } from '@/app/lib/paymentToken';
import { templates } from '@/app/data/templates';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      templateId,
      templateName,
      religion,
      language,
      unlockToken,
      razorpayOrderId,
      razorpayPaymentId,
    } = body;

    const parsedTemplateId = Number(templateId);
    const template = templates.find((t) => t.id === parsedTemplateId);

    const isFree = Boolean(template?.free);
    const verifiedToken = unlockToken
      ? verifyUnlockToken(String(unlockToken), parsedTemplateId)
      : null;

    // Log strictly non-PII download/conversion analytics to protect user privacy
    const logEntry = {
      templateId: parsedTemplateId,
      templateName: template?.name || templateName || 'Unknown',
      religion: typeof religion === 'string' ? religion.slice(0, 40) : '',
      language: typeof language === 'string' ? language.slice(0, 10) : 'en',
      isPaid: isFree || Boolean(verifiedToken),
      razorpayOrderId: verifiedToken?.orderId || razorpayOrderId || null,
      razorpayPaymentId: verifiedToken?.paymentId || razorpayPaymentId || null,
      createdAt: new Date(),
    };

    const client = await getMongoClient();
    if (client) {
      const db = client.db(process.env.MONGODB_DB_NAME || 'biodata_maker');
      const result = await db.collection('biodata_logs').insertOne(logEntry);
      return NextResponse.json({ success: true, id: result.insertedId });
    }

    return NextResponse.json({ success: true, mode: 'no_db' });
  } catch (error) {
    console.error('Error saving biodata analytics log:', error);
    return NextResponse.json({ success: false, error: 'Failed to save log' }, { status: 500 });
  }
}
