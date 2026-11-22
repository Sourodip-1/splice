import React from 'react';

/**
 * 1. Token Teardown (420×180)
 * 5 monochrome horizontal bars (representing bloated schemas) dissolving at a vertical Jali sieve
 * into 3 crisp emerging lines (search, describe, execute) with mono label "380K → 1.2K · 3 TOOLS".
 */
export function TokenTeardownDiagram({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 180" fill="none" className={className}>
      <style>{`
        @keyframes pulse-sieve {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
      `}</style>
      {/* Background boundary */}
      <rect x="1" y="1" width="418" height="178" stroke="currentColor" strokeWidth="1" opacity="0.15" />

      {/* Bloated incoming bars (Left) */}
      <text x="24" y="28" fill="currentColor" opacity="0.45" fontSize="10" fontFamily="monospace">
        RAW MCP SCHEMAS (~380K TOKENS)
      </text>
      <rect x="24" y="44" width="130" height="8" fill="currentColor" opacity="0.2" />
      <rect x="24" y="60" width="150" height="8" fill="currentColor" opacity="0.25" />
      <rect x="24" y="76" width="110" height="8" fill="currentColor" opacity="0.2" />
      <rect x="24" y="92" width="140" height="8" fill="currentColor" opacity="0.3" />
      <rect x="24" y="108" width="125" height="8" fill="currentColor" opacity="0.2" />

      {/* Vertical Hairline Jali Sieve (Center) */}
      <line x1="210" y1="20" x2="210" y2="160" stroke="#E85D2A" strokeWidth="1.5" strokeDasharray="4 2" />
      <polygon points="210,80 216,90 210,100 204,90" fill="#E85D2A" />

      {/* 3 Crisp Emerging Lines (Right) */}
      <text x="235" y="28" fill="#E85D2A" fontSize="10" fontFamily="monospace" fontWeight="bold">
        SPLICE CODE MODE (1.2K TOKENS)
      </text>
      <g stroke="currentColor" strokeWidth="1.5">
        <line x1="210" y1="56" x2="390" y2="56" stroke="#E85D2A" />
        <line x1="210" y1="90" x2="390" y2="90" stroke="currentColor" />
        <line x1="210" y1="124" x2="390" y2="124" stroke="currentColor" />
      </g>
      <text x="250" y="52" fill="#E85D2A" fontSize="9" fontFamily="monospace">01 search()</text>
      <text x="250" y="86" fill="currentColor" fontSize="9" fontFamily="monospace">02 describe()</text>
      <text x="250" y="120" fill="currentColor" fontSize="9" fontFamily="monospace">03 execute()</text>

      {/* Summary Footer */}
      <text x="24" y="152" fill="currentColor" opacity="0.7" fontSize="10" fontFamily="monospace">
        99.7% TOKENS STRIPPED · ZERO REDUNDANCY
      </text>
    </svg>
  );
}

/**
 * 2. 3-Tool Protocol Mandala (360×220)
 * Single r=64 hairline circle with 3 minimal 120° nodes, orbiting saffron dot, and central Jali diamond.
 */
export function ProtocolMandalaDiagram({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 360 220" fill="none" className={className}>
      <style>{`
        @keyframes orbit-dot {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
      {/* Outer subtle circle */}
      <circle cx="180" cy="110" r="64" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <circle cx="180" cy="110" r="82" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 3" opacity="0.2" />

      {/* Central Saffron Diamond */}
      <polygon points="180,102 188,110 180,118 172,110" fill="#E85D2A" />

      {/* Node 1: SEARCH (Top: 0 deg) */}
      <line x1="180" y1="110" x2="180" y2="46" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.4" />
      <circle cx="180" cy="46" r="4" fill="currentColor" />
      <text x="180" y="32" fill="currentColor" fontSize="10" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
        01 SEARCH
      </text>

      {/* Node 2: DESCRIBE (Bottom Right: 120 deg) */}
      <line x1="180" y1="110" x2="235" y2="142" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.4" />
      <circle cx="235" cy="142" r="4" fill="currentColor" />
      <text x="250" y="158" fill="currentColor" fontSize="10" fontFamily="monospace" textAnchor="start" fontWeight="bold">
        02 DESCRIBE
      </text>

      {/* Node 3: EXECUTE (Bottom Left: 240 deg) */}
      <line x1="180" y1="110" x2="125" y2="142" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.4" />
      <circle cx="125" cy="142" r="4" fill="#E85D2A" />
      <text x="110" y="158" fill="#E85D2A" fontSize="10" fontFamily="monospace" textAnchor="end" fontWeight="bold">
        03 EXECUTE
      </text>

      {/* Orbiting Saffron Dot */}
      <g
        style={{
          transformBox: 'fill-box',
          transformOrigin: '180px 110px',
          animation: 'orbit-dot 6s linear infinite',
        }}
      >
        <circle cx="180" cy="46" r="3" fill="#E85D2A" />
      </g>
    </svg>
  );
}

/**
 * 3. QuickJS Yantra Fortress (420×180)
 * Clean 1.5px rectangular sandbox boundary. Inside, env probe rebounds off wall.
 * Outside at EDGE PROXY, saffron +KEY signal attaches.
 */
export function QuickJSYantraFortressDiagram({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 180" fill="none" className={className}>
      {/* Sandbox Outer Boundary */}
      <rect x="20" y="30" width="190" height="120" stroke="currentColor" strokeWidth="1.5" />
      <text x="32" y="52" fill="currentColor" fontSize="10" fontFamily="monospace" fontWeight="bold">
        AIR-GAPPED SANDBOX
      </text>
      <text x="32" y="68" fill="currentColor" opacity="0.5" fontSize="8" fontFamily="monospace">
        QuickJS Isolate · 150ms CPU cap
      </text>

      {/* Inside probe rebounding */}
      <path d="M 40 100 L 140 100 L 110 125" stroke="#E85D2A" strokeWidth="1.2" strokeDasharray="2 2" />
      <circle cx="140" cy="100" r="3" fill="#E85D2A" />
      <text x="40" y="92" fill="#E85D2A" fontSize="9" fontFamily="monospace">
        process.env probe ⤾ REFUSED
      </text>

      {/* Arrow leaving sandbox to Edge Proxy */}
      <line x1="210" y1="100" x2="265" y2="100" stroke="currentColor" strokeWidth="1.2" />
      <polygon points="265,100 258,96 258,104" fill="currentColor" />

      {/* Edge Proxy Boundary (Outside) */}
      <rect x="270" y="50" width="130" height="80" stroke="#E85D2A" strokeWidth="1.2" strokeDasharray="4 2" />
      <text x="282" y="74" fill="#E85D2A" fontSize="10" fontFamily="monospace" fontWeight="bold">
        EDGE PROXY
      </text>
      <text x="282" y="90" fill="currentColor" opacity="0.7" fontSize="8" fontFamily="monospace">
        Cloaked Credential Inject
      </text>
      <text x="282" y="112" fill="#E85D2A" fontSize="9" fontFamily="monospace">
        + API_KEY → TARGET
      </text>
    </svg>
  );
}

/**
 * 4. CoWork Multi-Splicing Loom (420×180)
 * Three horizontal rails (STRIPE, GITHUB, SLACK) weaving through masked braid into UNIFIED SANDBOX.
 */
export function CoWorkLoomDiagram({ className = 'w-full h-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 180" fill="none" className={className}>
      {/* 3 Input Rails */}
      <text x="20" y="50" fill="currentColor" fontSize="10" fontFamily="monospace">STRIPE</text>
      <line x1="75" y1="46" x2="180" y2="46" stroke="currentColor" strokeWidth="1.5" />

      <text x="20" y="94" fill="currentColor" fontSize="10" fontFamily="monospace">GITHUB</text>
      <line x1="75" y1="90" x2="180" y2="90" stroke="currentColor" strokeWidth="1.5" />

      <text x="20" y="138" fill="currentColor" fontSize="10" fontFamily="monospace">SLACK</text>
      <line x1="75" y1="134" x2="180" y2="134" stroke="currentColor" strokeWidth="1.5" />

      {/* Central Braid Lattice */}
      <rect x="180" y="30" width="60" height="120" stroke="#E85D2A" strokeWidth="1" strokeDasharray="3 3" />
      <path d="M 180 46 Q 210 90 240 90" stroke="currentColor" strokeWidth="1.5" />
      <path d="M 180 90 Q 210 90 240 90" stroke="#E85D2A" strokeWidth="2" />
      <path d="M 180 134 Q 210 90 240 90" stroke="currentColor" strokeWidth="1.5" />
      <polygon points="210,84 216,90 210,96 204,90" fill="#E85D2A" />

      {/* Unified Output Rail */}
      <line x1="240" y1="90" x2="390" y2="90" stroke="#E85D2A" strokeWidth="2" />
      <polygon points="390,90 382,85 382,95" fill="#E85D2A" />

      <text x="260" y="78" fill="#E85D2A" fontSize="10" fontFamily="monospace" fontWeight="bold">
        UNIFIED SANDBOX
      </text>
      <text x="260" y="112" fill="currentColor" opacity="0.6" fontSize="8" fontFamily="monospace">
        Zero inter-agent roundtrips
      </text>
    </svg>
  );
}

