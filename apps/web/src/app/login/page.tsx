'use client';

import React, { Suspense } from 'react';
import SignupPage from '../signup/page';

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-mono text-xs">Loading...</div>}>
      <SignupPage />
    </Suspense>
  );
}

