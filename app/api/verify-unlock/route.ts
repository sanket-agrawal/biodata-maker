import { NextResponse } from 'next/server';
import { verifyUnlockToken } from '@/app/lib/paymentToken';

export async function POST(request: Request) {
  try {
    const { token, templateId } = await request.json();
    const parsedId = Number(templateId);

    if (!token || Number.isNaN(parsedId)) {
      return NextResponse.json({ unlocked: false }, { status: 400 });
    }

    const payload = verifyUnlockToken(String(token), parsedId);
    if (!payload) {
      return NextResponse.json({ unlocked: false });
    }

    return NextResponse.json({
      unlocked: true,
      orderId: payload.orderId,
      paymentId: payload.paymentId,
    });
  } catch {
    return NextResponse.json({ unlocked: false }, { status: 500 });
  }
}
