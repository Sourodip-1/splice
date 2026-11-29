'use client';

import React, { useEffect, useState } from 'react';
import { EtherealSmokeShader } from '@/components/ui/ethereal-smoke-shader';
import { ContourTide } from '@/components/ui/contour-tide';

interface BentoShaderCardProps {
  index: number;
  widthSpan: number;
  heightSpan: number;
}

export function BentoShaderCard({
  index,
  widthSpan,
  heightSpan,
}: BentoShaderCardProps) {
  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    const checkDark = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };
    checkDark();

    const observer = new MutationObserver(checkDark);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  // Only render WebGL in Dark Mode on wide (>=2 col) slots capped at 2 instances
  const useWebGl = isDark && index < 2 && widthSpan >= 2;
  const useTide = index % 2 === 1;

  return (
    <div
      aria-hidden="true"
      className={`relative h-full w-full min-h-[168px] rounded-2xl border overflow-hidden select-none transition-colors duration-300 ${
        isDark
          ? 'border-[#242424] bg-[#0B0B0D]'
          : 'border-[#D4CFC4] bg-[#F4F1EA] shadow-2xs'
      }`}
      style={
        heightSpan > 1
          ? { minHeight: `${heightSpan * 172 + (heightSpan - 1) * 16}px` }
          : undefined
      }
    >
      {useWebGl ? (
        useTide ? (
          <ContourTide
            className="h-full w-full"
            backgroundColor="#0B0B0D"
            waterColor="#3F3F46"
            crestColor="#EA580C"
            density={0.75}
            waveHeight={0.75}
            speed={0.45}
            glow={0.22}
            interactive={true}
            clickRipples={true}
          />
        ) : (
          <EtherealSmokeShader
            className="h-full w-full"
            bgColor="#09090B"
            atmoColor="#18100C"
            smokeColor="#9A3412"
            coreColor="#EA580C"
            intensity={0.32}
            spread={1.2}
            turbulence={0.8}
            speed={0.4}
            origin={index % 2 === 0 ? 'right' : 'left'}
          />
        )
      ) : (
        /* Crisp Light/Dark ambient wave + architectural dot shader surface */
        <div className="relative h-full w-full overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background: isDark
                ? 'radial-gradient(110% 90% at 85% 20%, rgba(234, 88, 12, 0.14) 0%, rgba(24, 24, 27, 0.45) 55%, #0B0B0D 100%)'
                : 'radial-gradient(110% 90% at 85% 20%, rgba(234, 88, 12, 0.12) 0%, rgba(235, 229, 218, 0.7) 58%, #F4F1EA 100%)',
            }}
          />
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 400 200"
            preserveAspectRatio="none"
          >
            <path
              d="M0,125 C95,75 185,165 295,98 C345,68 378,86 400,74 L400,200 L0,200 Z"
              fill={isDark ? 'rgba(234, 88, 12, 0.08)' : 'rgba(234, 88, 12, 0.07)'}
            />
            <path
              d="M0,148 C115,112 215,172 400,122"
              fill="none"
              stroke={isDark ? 'rgba(255,255,255,0.09)' : 'rgba(17,17,16,0.09)'}
              strokeWidth="1.2"
            />
            <path
              d="M0,96 C140,136 250,62 400,104"
              fill="none"
              stroke={isDark ? 'rgba(234,88,12,0.16)' : 'rgba(234,88,12,0.18)'}
              strokeWidth="1"
            />
          </svg>
        </div>
      )}

      <div
        className={`pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ${
          isDark ? 'ring-white/[0.04]' : 'ring-black/[0.04]'
        }`}
      />
    </div>
  );
}
