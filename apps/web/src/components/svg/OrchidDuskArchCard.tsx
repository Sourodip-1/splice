import React from 'react';

interface OrchidDuskArchCardProps {
  className?: string;
  showMandala?: boolean;
  children?: React.ReactNode;
}

/**
 * OrchidDuskArchCard — React + Tailwind (Grain 50% · Watermark ON)
 * Modeled from Grainy SVG Studio with multi-cusped Mughal / Jharokha Ogee Arch,
 * interlocking geometric mandala crest, and 50% contrast-boosted fractal grain overlay.
 */
export function OrchidDuskArchCard({
  className = 'w-full aspect-[4/3] rounded-[24px] sm:rounded-[30px]',
  showMandala = true,
  children,
}: OrchidDuskArchCardProps) {
  return (
    <div
      className={`group relative overflow-hidden isolate shadow-[0_16px_56px_-12px_rgba(192,148,232,0.4)] dark:shadow-[0_16px_56px_-12px_rgba(192,148,232,0.25)] ${className}`}
    >
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          {/* Soft atmospheric radial vignette fading into bright luminous center */}
          <radialGradient id="vig-orchid-dusk-arch" cx="50%" cy="40%" r="72%" fx="50%" fy="38%">
            <stop offset="0%" stopColor="#F8F1FE" />
            <stop offset="56%" stopColor="#DFC5F5" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#C094E8" />
          </radialGradient>

          {/* Back cusped Jharokha arch vertical fade gradient */}
          <linearGradient id="arch-back-orchid-dusk-arch" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#9D66D6" stopOpacity="0.92" />
            <stop offset="52%" stopColor="#BE94E8" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#EADBF9" stopOpacity="0.12" />
          </linearGradient>

          {/* Front nested cusped Jharokha arch vertical fade gradient */}
          <linearGradient id="arch-front-orchid-dusk-arch" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#9058CD" stopOpacity="0.94" />
            <stop offset="65%" stopColor="#DEC6F6" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#F8F1FE" stopOpacity="0.06" />
          </linearGradient>

          {/* Subtle foreground bottom side-scallops */}
          <linearGradient id="arch-base-orchid-dusk-arch" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#9058CD" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#DEC6F6" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {/* Atmospheric Background */}
        <rect width="400" height="300" fill="#C094E8" />
        <rect width="400" height="300" fill="url(#vig-orchid-dusk-arch)" />

        {/* Subtle decorative inner watermark halo behind mandala */}
        <g className="arch-watermark-detail" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.28">
          <circle cx="200" cy="96" r="56" strokeDasharray="2 5" />
        </g>

        {/* Layer 1 (Back): Wide Multi-Cusped Mughal / Jharokha Ogee Arch rising from bottom */}
        <g className="arch-layer-back">
          <path
            d="M-12 310 V248 C14 214 58 208 88 232 C92 192 122 174 162 176 C180 177 194 164 200 146 C206 164 220 177 238 176 C278 174 308 192 312 232 C342 208 386 214 412 248 V310 Z"
            fill="url(#arch-back-orchid-dusk-arch)"
          />
        </g>

        {/* Layer 2 (Front): Nested Foreground Cusped Jharokha Arch + Side Scallops */}
        <g className="arch-layer-front">
          <path
            d="M58 310 C68 294 90 290 106 302 C110 264 138 250 168 252 C184 253 195 243 200 228 C205 243 216 253 232 252 C262 250 290 264 294 302 C310 290 332 294 342 310 Z"
            fill="url(#arch-front-orchid-dusk-arch)"
          />
          {/* Subtle side foreground scallops */}
          <path d="M-4 310 C12 288 42 286 58 310 Z" fill="url(#arch-base-orchid-dusk-arch)" />
          <path d="M342 310 C358 286 388 288 404 310 Z" fill="url(#arch-base-orchid-dusk-arch)" />
        </g>

        {/* Signature Splice Jali Mark (White Woven Loops + Central Saffron Diamond Bindu) */}
        {showMandala && (
          <g className="arch-mandala-crest" transform="translate(200, 96) scale(1.15) translate(-32, -32)">
            {/* Loop 1 (+45 deg): Over at top/bottom, spliced under at left/right */}
            <g transform="rotate(45 32 32)">
              <path
                d="M 47.40 21.5 L 49.5 21.5 A 10.5 10.5 0 0 1 49.5 42.5 L 26.40 42.5"
                stroke="#FFFFFF"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 16.60 42.5 L 14.5 42.5 A 10.5 10.5 0 0 1 14.5 21.5 L 37.60 21.5"
                stroke="#FFFFFF"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
            {/* Loop 2 (-45 deg): Over at left/right, spliced under at top/bottom */}
            <g transform="rotate(-45 32 32)">
              <path
                d="M 47.40 21.5 L 49.5 21.5 A 10.5 10.5 0 0 1 49.5 42.5 L 26.40 42.5"
                stroke="#FFFFFF"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 16.60 42.5 L 14.5 42.5 A 10.5 10.5 0 0 1 14.5 21.5 L 37.60 21.5"
                stroke="#FFFFFF"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
            {/* Central Saffron Diamond Bindu */}
            <path d="M 32 26.80 L 37.20 32 L 32 37.20 L 26.80 32 Z" fill="#E85D2A" />
          </g>
        )}
      </svg>

      {/* Optional Foreground Content */}
      {children && <div className="absolute inset-0 z-10 flex items-center justify-center p-6">{children}</div>}

      {/* 50% Contrast-Boosted SVG Grain Filter Overlay */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full mix-blend-overlay z-20"
        style={{ opacity: 0.5 }}
        viewBox="0 0 320 200"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <filter
            id="grain-orchid-dusk-arch"
            x="0%"
            y="0%"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves="3"
              stitchTiles="stitch"
              result="n"
            />
            <feColorMatrix type="saturate" values="0" in="n" result="g" />
            <feComponentTransfer in="g">
              <feFuncR type="linear" slope="1.55" intercept="-0.275" />
              <feFuncG type="linear" slope="1.55" intercept="-0.275" />
              <feFuncB type="linear" slope="1.55" intercept="-0.275" />
              <feFuncA type="linear" slope="0.85" intercept="0" />
            </feComponentTransfer>
          </filter>
        </defs>
        <rect width="320" height="200" filter="url(#grain-orchid-dusk-arch)" />
      </svg>
    </div>
  );
}
