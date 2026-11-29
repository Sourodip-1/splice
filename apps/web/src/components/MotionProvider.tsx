'use client';

import React from 'react';
import { MotionConfig, motion } from 'motion/react';
import { usePathname } from 'next/navigation';

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.32, ease: SMOOTH_EASE }}
    >
      {children}
    </MotionConfig>
  );
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: SMOOTH_EASE }}
      className="flex-1 flex flex-col"
    >
      {children}
    </motion.div>
  );
}

