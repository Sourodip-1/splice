import crypto from 'node:crypto';

export interface VerificationPayload {
  email: string;
  name: string;
  redirect: string;
  exp: number;
}

function getSigningSecret(): string {
  return (
    process.env.AUTH_SECRET ||
    process.env.RESEND_API_KEY ||
    process.env.DATABASE_URL ||
    'splice-dev-verification-secret'
  );
}

export function createEmailVerificationToken(
  email: string,
  redirect: string = '/dashboard'
): string {
  const cleanEmail = email.trim().toLowerCase();
  const derivedName = cleanEmail
    .split('@')[0]
    .replace(/[._-]+/g, ' ')
    .replace(/\b\w/g, (l) => l.toUpperCase());

  const payload: VerificationPayload = {
    email: cleanEmail,
    name: derivedName || cleanEmail.split('@')[0],
    redirect: redirect.startsWith('/') ? redirect : '/dashboard',
    exp: Date.now() + 30 * 60 * 1000, // 30 minutes
  };

  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64url');

  return `${encoded}.${sig}`;
}

export function verifyEmailVerificationToken(token: string): VerificationPayload | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [encoded, sig] = parts;

    const expectedSig = crypto
      .createHmac('sha256', getSigningSecret())
      .update(encoded)
      .digest('base64url');

    const sigBuf = Buffer.from(sig);
    const expectedBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
      return null;
    }

    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as VerificationPayload;
    if (!parsed?.email || !parsed?.exp || Date.now() > parsed.exp) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function sendSpliceVerificationEmail({
  to,
  verifyUrl,
}: {
  to: string;
  verifyUrl: string;
}): Promise<{ sent: boolean; id?: string; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { sent: false, error: 'RESEND_API_KEY is not configured' };
  }

  const from = process.env.RESEND_FROM_EMAIL || 'Splice <Splice-Welcome@postpipe.in>';

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif; max-width: 520px; margin: 0 auto; padding: 32px 24px; color: #111110; background: #FAF9F6;">
      <div style="background: #FFFFFF; border: 1px solid #D4CFC4; border-radius: 16px; padding: 32px;">
        <div style="font-size: 13px; font-weight: 600; color: #EA580C; margin-bottom: 12px;">
          Splice by Postpipe
        </div>
        <h1 style="font-size: 22px; font-weight: 600; margin: 0 0 12px 0; letter-spacing: -0.02em; color: #111110;">
          Verify your email to continue
        </h1>
        <p style="font-size: 14px; line-height: 1.6; color: #3F3E39; margin: 0 0 24px 0;">
          Click the button below to confirm <strong>${to}</strong> and enter your Splice workspace. This link expires in 30 minutes.
        </p>
        <a href="${verifyUrl}" style="display: inline-block; background: #EA580C; color: #FFFFFF; text-decoration: none; font-size: 14px; font-weight: 600; padding: 12px 22px; border-radius: 10px;">
          Verify Email &amp; Enter Splice
        </a>
        <p style="font-size: 12px; line-height: 1.5; color: #666560; margin: 24px 0 0 0; word-break: break-all;">
          Or paste this link into your browser:<br />
          <a href="${verifyUrl}" style="color: #EA580C;">${verifyUrl}</a>
        </p>
      </div>
      <p style="font-size: 11px; color: #666560; text-align: center; margin-top: 16px;">
        If you didn&apos;t request this email, you can safely ignore it.
      </p>
    </div>
  `;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: 'Verify your email for Splice',
      html,
      text: `Verify your email for Splice by visiting: ${verifyUrl} (expires in 30 minutes).`,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    return { sent: false, error: errText || `Resend error (${res.status})` };
  }

  const data = (await res.json()) as { id?: string };
  return { sent: true, id: data.id };
}

