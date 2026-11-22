'use client';

import React from 'react';
import { SpliceLoader, SpliceLoaderProps } from '@/components/SpliceLoader';

export function JaliLoader(props: SpliceLoaderProps) {
  return <SpliceLoader {...props} />;
}

export { SpliceLoader };
export default JaliLoader;
