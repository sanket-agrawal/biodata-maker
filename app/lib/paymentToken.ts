import crypto from 'crypto';

function getSigningSecret(): string | null {
  if (process.env.RAZORPAY_KEY_SECRET) {
    return process.env.RAZORPAY_KEY_SECRET;
  }
  if (process.env.NODE_ENV !== 'production') {
    return 'dev-local-biodata-unlock-secret';
  }
  return null;
}

export type UnlockTokenPayload = {
  templateId: number;
  orderId: string;
  paymentId: string;
  exp: number;
};

export function createUnlockToken(payload: Omit<UnlockTokenPayload, 'exp'>): string | null {
  const secret = getSigningSecret();
  if (!secret) return null;

  const fullPayload: UnlockTokenPayload = {
    ...payload,
    exp: Date.now() + 30 * 24 * 60 * 60 * 1000, // 30 days
  };

  const encoded = Buffer.from(JSON.stringify(fullPayload)).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyUnlockToken(token: string, expectedTemplateId?: number): UnlockTokenPayload | null {
  const secret = getSigningSecret();
  if (!secret || !token || !token.includes('.')) return null;

  const [encoded, sig] = token.split('.');
  if (!encoded || !sig) return null;

  const expectedSig = crypto.createHmac('sha256', secret).update(encoded).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);

  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as UnlockTokenPayload;
    if (!parsed.exp || parsed.exp < Date.now()) return null;
    if (expectedTemplateId !== undefined && parsed.templateId !== expectedTemplateId) return null;
    return parsed;
  } catch {
    return null;
  }
}
