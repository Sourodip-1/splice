'use client';

import React, { useState } from 'react';

export function JaliSplashModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [key, setKey] = useState(0);

  if (!isOpen) return null;

  const handleReplay = () => {
    setKey((prev) => prev + 1);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-6 animate-fadeIn"
      onClick={onClose}
    >
      <div
        key={key}
        className="relative flex flex-col items-center justify-center p-12 max-w-md w-full bg-achromatic-surface border border-achromatic-border text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 280 80"
          fill="none"
          role="img"
          aria-label="Splice by Postpipe"
          className="w-full h-auto max-w-[320px]"
        >
          <style>{`
            .sp-bindu {
              transform-box: fill-box;
              transform-origin: center;
              animation: sp-bindu-in 0.35s cubic-bezier(0.22, 1, 0.36, 1) 0s both;
            }
            .sp-loop-1 {
              stroke-dasharray: 111;
              stroke-dashoffset: 111;
              stroke-linecap: round;
              animation: sp-draw 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
            }
            .sp-loop-2 {
              stroke-dasharray: 111;
              stroke-dashoffset: 111;
              stroke-linecap: round;
              animation: sp-draw 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.3s both;
            }
            .sp-divider {
              transform-origin: 82px 16px;
              animation: sp-divider-in 0.4s cubic-bezier(0.22, 1, 0.36, 1) 0.85s both;
            }
            .sp-wordmark {
              animation: sp-word-up 0.55s cubic-bezier(0.22, 1, 0.36, 1) 1.0s both;
            }
            .sp-sublabel {
              animation: sp-sub-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) 1.25s both;
            }

            @keyframes sp-bindu-in {
              0%   { transform: scale(0); opacity: 0; }
              70%  { transform: scale(1.3); opacity: 1; }
              100% { transform: scale(1); opacity: 1; }
            }
            @keyframes sp-draw {
              to { stroke-dashoffset: 0; }
            }
            @keyframes sp-divider-in {
              from { transform: scaleY(0); opacity: 0; }
              to   { transform: scaleY(1); opacity: 0.3; }
            }
            @keyframes sp-word-up {
              from { transform: translateY(18px); opacity: 0; }
              to   { transform: translateY(0);    opacity: 1; }
            }
            @keyframes sp-sub-in {
              from { transform: translateX(-10px); opacity: 0; }
              to   { transform: translateX(0);     opacity: 0.6; }
            }
          `}</style>

          {/* Central Bindu Diamond */}
          <path d="M 32 26.80 L 37.20 32 L 32 37.20 L 26.80 32 Z" fill="#E85D2A" className="sp-bindu" />

          {/* Loop 1 (+45 deg) */}
          <g transform="rotate(45 32 32)">
            <path
              d="M 47.40 21.5 L 49.5 21.5 A 10.5 10.5 0 0 1 49.5 42.5 L 26.40 42.5"
              stroke="currentColor"
              strokeWidth="4"
              className="sp-loop-1"
            />
            <path
              d="M 16.60 42.5 L 14.5 42.5 A 10.5 10.5 0 0 1 14.5 21.5 L 37.60 21.5"
              stroke="currentColor"
              strokeWidth="4"
              className="sp-loop-1"
            />
          </g>

          {/* Loop 2 (-45 deg) */}
          <g transform="rotate(-45 32 32)">
            <path
              d="M 47.40 21.5 L 49.5 21.5 A 10.5 10.5 0 0 1 49.5 42.5 L 26.40 42.5"
              stroke="currentColor"
              strokeWidth="4"
              className="sp-loop-2"
            />
            <path
              d="M 16.60 42.5 L 14.5 42.5 A 10.5 10.5 0 0 1 14.5 21.5 L 37.60 21.5"
              stroke="currentColor"
              strokeWidth="4"
              className="sp-loop-2"
            />
          </g>

          {/* Vertical Hairline Divider */}
          <line x1="82" y1="16" x2="82" y2="64" stroke="currentColor" strokeWidth="1" className="sp-divider" />

          {/* Wordmark */}
          <g className="sp-wordmark">
            <text
              x="98"
              y="42"
              fill="currentColor"
              fontFamily="var(--font-sans), Inter, sans-serif"
              fontSize="30"
              fontWeight="600"
              letterSpacing="-0.03em"
            >
              splice
            </text>
          </g>

          {/* Sublabel */}
          <g className="sp-sublabel">
            <text
              x="99"
              y="58"
              fill="currentColor"
              fontFamily="var(--font-mono), JetBrains Mono, monospace"
              fontSize="8.5"
              letterSpacing="0.18em"
            >
              BY POSTPIPE
            </text>
          </g>
        </svg>

        <div className="mt-8 flex items-center justify-between w-full border-t border-achromatic-border pt-4">
          <button
            onClick={handleReplay}
            className="px-3 py-1.5 text-xs font-mono text-saffron border border-saffron/40 hover:bg-saffron/10 transition"
          >
            ↺ Replay Animation
          </button>
          <button
            onClick={onClose}
            className="px-3 py-1.5 text-xs font-mono text-achromatic-muted hover:text-white transition"
          >
            [Close ESC]
          </button>
        </div>
      </div>
    </div>
  );
}

