import { NextRequest, NextResponse } from 'next/server';
import {
  createEmailVerificationToken,
  sendSpliceVerificationEmail,
} from '@/lib/email-verification';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const redirect = typeof body.redirect === 'string' ? body.redirect : '/dashboard';

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    const origin =
      process.env.NEXT_PUBLIC_APP_URL ||
      req.nextUrl.origin ||
      'https://splice.postpipe.in';

    const token = createEmailVerificationToken(email, redirect);
    const verifyUrl = `${origin.replace(/\/$/, '')}/api/auth/verify?token=${encodeURIComponent(token)}`;

    const result = await sendSpliceVerificationEmail({ to: email, verifyUrl });

    if (!result.sent) {
      // Allow local development fallback if RESEND_API_KEY is not set yet
      if (process.env.NODE_ENV !== 'production' && result.error?.includes('RESEND_API_KEY')) {
        return NextResponse.json({
          sent: false,
          needsConfig: true,
          message: 'RESEND_API_KEY is not set in .env yet. Use the local verification link below or add RESEND_API_KEY.',
          devVerifyUrl: verifyUrl,
        });
      }
      return NextResponse.json(
        { error: result.error || 'Failed to send verification email.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      sent: true,
      email,
      message: `Verification email sent from Splice-Welcome@postpipe.in to ${email}.`,
    });
  } catch (err: any) {
    console.error('[Auth Verification] Send error:', err);
    return NextResponse.json(
      { error: err.message || 'Failed to send verification email.' },
      { status: 500 }
    );
  }
}

