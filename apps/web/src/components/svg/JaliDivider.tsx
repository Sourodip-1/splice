import React from 'react';

export function JaliDivider({ className = 'w-full my-12' }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 800 44"
        fill="none"
        className="w-full max-w-5xl h-8 text-current opacity-40 hover:opacity-80 transition"
      >
        {/* Left rail */}
        <line x1="16" y1="22" x2="355" y2="22" stroke="currentColor" strokeWidth="1" />
        <polygon points="16,22 22,18 28,22 22,26" stroke="currentColor" strokeWidth="1" fill="none" />

        {/* Center 3-diamond Jali lattice */}
        <polygon points="370,22 380,14 390,22 380,30" stroke="currentColor" strokeWidth="1" fill="none" />
        <polygon points="400,22 410,12 420,22 410,32" stroke="#E85D2A" strokeWidth="1.2" fill="none" />
        <polygon points="410,18 414,22 410,26 406,22" fill="#E85D2A" />
        <polygon points="430,22 440,14 450,22 440,30" stroke="currentColor" strokeWidth="1" fill="none" />

        {/* Right rail */}
        <line x1="465" y1="22" x2="784" y2="22" stroke="currentColor" strokeWidth="1" />
        <polygon points="784,22 778,18 772,22 778,26" stroke="currentColor" strokeWidth="1" fill="none" />
      </svg>
    </div>
  );
}

