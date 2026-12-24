"use client";

import * as React from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export type NeonScriptTheme = "paper" | "obsidian";

export interface NeonScriptBrand {
  name: string;
  extraClass: string;
}

export interface NeonScriptPartnersProps {
  /** Surface color theme. */
  theme?: NeonScriptTheme;
  /** Color of the hand-drawn brush signature behind the typography. */
  accentColor?: string;
  /** Two-line uppercase section heading. */
  headingLines?: [string, string];
  /** Supporting copy aligned opposite the heading. */
  description?: string;
  /** Typeset partner brand marks shown across the bottom row. */
  brands?: NeonScriptBrand[];
  /** Opacity of the unscaled SVG grain overlay (0 to 0.4). */
  grainOpacity?: number;
  /** Compact height mode for previews and cards instead of 94vh. */
  compact?: boolean;
  /** Optional footer bar rendered cleanly inside the same container. */
  footerSlot?: React.ReactNode;
  /** Render as semantic <footer> or <section>. */
  as?: "section" | "footer";
  /** Optional wrapper className. */
  className?: string;
}

const DEFAULT_BRANDS: NeonScriptBrand[] = [
  { name: "Cursor", extraClass: "font-sans text-[17px] font-semibold tracking-[-0.02em]" },
  { name: "Claude", extraClass: "font-serif text-[20px] tracking-[0.01em]" },
  { name: "VS Code", extraClass: "font-sans text-[15px] font-medium tracking-[0.02em]" },
  { name: "STRIPE", extraClass: "font-sans text-[15px] font-bold tracking-[0.14em]" },
  { name: "GitHub", extraClass: "font-sans text-[16px] font-semibold tracking-[-0.02em]" },
  { name: "NEON", extraClass: "font-mono text-[14px] font-semibold tracking-[0.16em]" },
  { name: "Linear", extraClass: "font-sans text-[16px] font-medium tracking-[-0.01em]" },
];

// Hand-drawn cursive brush strokes spelling "Splice"
const SPLICE_STROKES: { d: string; length: number; width?: number }[] = [
  // S
  {
    d: "M 232 122 C 218 76, 128 70, 108 118 C 88 168, 224 182, 206 252 C 190 310, 92 316, 62 272",
    length: 560,
    width: 24,
  },
  // p stem
  {
    d: "M 328 168 C 318 228, 304 306, 288 378 C 284 394, 272 396, 266 382",
    length: 250,
    width: 22,
  },
  // p bowl
  {
    d: "M 314 202 C 350 156, 424 162, 420 218 C 416 266, 356 286, 310 264",
    length: 290,
    width: 20,
  },
  // l
  {
    d: "M 464 252 C 498 202, 548 128, 558 84 C 562 66, 540 62, 526 88 C 502 134, 478 214, 474 268 C 472 288, 514 288, 552 256",
    length: 490,
    width: 21,
  },
  // i stem
  {
    d: "M 616 178 C 606 214, 594 248, 592 270 C 590 286, 622 284, 650 258",
    length: 170,
    width: 21,
  },
  // i dot
  {
    d: "M 626 124 L 634 134",
    length: 24,
    width: 26,
  },
  // c
  {
    d: "M 778 192 C 756 158, 694 166, 682 222 C 670 278, 728 296, 788 256",
    length: 290,
    width: 21,
  },
  // e
  {
    d: "M 832 228 C 884 222, 950 212, 944 182 C 938 156, 868 158, 846 216 C 824 274, 898 298, 1004 246",
    length: 420,
    width: 21,
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function NeonScriptPartners({
  theme = "paper",
  accentColor = "#0070F3",
  headingLines = ["BUILT FOR", "EVERY AGENT"],
  description = "Compile any API or MCP server into 3 sandboxed Code Mode tools under 380 tokens.",
  brands = DEFAULT_BRANDS,
  grainOpacity = 0.22,
  compact = false,
  footerSlot,
  as = "footer",
  className = "",
}: NeonScriptPartnersProps) {
  const reduce = Boolean(useReducedMotion());
  const field = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: field,
    offset: ["start end", "end start"],
  });
  const row = useTransform(scrollYProgress, [0, 1], ["2.5%", "-2.5%"]);
  const inView = useInView(field, { once: true, amount: 0.12 });
  const isDark = theme === "obsidian";

  const Component = as;

  return (
    <Component
      ref={field as any}
      className={`relative flex w-full flex-col justify-between overflow-hidden border-t transition-colors duration-300 ${
        compact
          ? "min-h-[420px] pt-14 pb-8 md:min-h-[460px] md:pt-16 md:pb-10"
          : "min-h-[540px] pt-20 pb-10 md:min-h-[600px] md:pt-24 md:pb-12"
      } ${
        isDark
          ? "border-[#222222] bg-[#0b0b0d]"
          : "border-[#E5E5E5] bg-[#f7f7f5]"
      } ${className}`}
    >
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-0 z-[1] ${
          isDark ? "mix-blend-screen" : "mix-blend-multiply"
        }`}
        style={{
          backgroundImage: GRAIN,
          backgroundSize: "120px 120px",
          opacity: isDark ? Math.min(0.14, grainOpacity * 0.55) : grainOpacity,
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <div className="relative z-10 grid gap-8 md:grid-cols-12 md:gap-8">
          <motion.h2
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: EASE }}
            className={`font-sans text-[clamp(2rem,5.4vw,3.6rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] md:col-span-6 ${
              isDark ? "text-neutral-100" : "text-neutral-900"
            }`}
          >
            <span className="block">{headingLines[0]}</span>
            <span className="block">{headingLines[1]}</span>
          </motion.h2>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
            className={`max-w-sm self-start font-sans text-[15px] leading-relaxed md:col-span-5 md:col-start-8 md:text-[16px] ${
              isDark ? "text-neutral-400" : "text-neutral-700"
            }`}
          >
            {description}
          </motion.p>
        </div>

        <SpliceLettering
          write={reduce || inView}
          reduce={reduce}
          accentColor={accentColor}
          compact={compact}
        />

        <motion.ul
          style={{ x: reduce ? 0 : row }}
          className={`relative z-10 mt-10 grid grid-cols-2 items-center gap-x-6 gap-y-6 md:flex md:flex-wrap md:justify-between md:gap-x-10 ${
            compact ? "md:mt-16" : "md:mt-24"
          }`}
        >
          {brands.map((m, i) => (
            <motion.li
              key={m.name}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: i * 0.06, ease: EASE }}
              className={`${
                isDark
                  ? "border-neutral-200 text-neutral-100"
                  : "border-neutral-900 text-neutral-900"
              } ${m.extraClass}`}
            >
              {m.name}
            </motion.li>
          ))}
        </motion.ul>

        {footerSlot && (
          <div
            className={`relative z-10 mt-12 border-t pt-6 ${
              isDark ? "border-neutral-800/80" : "border-neutral-300/80"
            }`}
          >
            {footerSlot}
          </div>
        )}
      </div>
    </Component>
  );
}

function SpliceLettering({
  write,
  reduce,
  accentColor,
  compact,
}: {
  write: boolean;
  reduce: boolean;
  accentColor: string;
  compact: boolean;
}) {
  let time = 0.15;
  const plan = SPLICE_STROKES.map((s) => {
    const writeTime = Math.min(0.65, Math.max(0.14, s.length / 950));
    const start = time;
    time += writeTime + 0.04;
    return { ...s, start, writeTime };
  });

  return (
    <svg
      aria-hidden
      viewBox="0 0 1080 420"
      className={`pointer-events-none mx-auto mt-6 block w-[92%] max-w-[760px] -rotate-[4deg] select-none md:absolute md:left-1/2 md:mt-0 md:-translate-x-1/2 md:-translate-y-1/2 ${
        compact
          ? "md:top-[52%] md:w-[min(64%,620px)]"
          : "md:top-[52%] md:w-[min(68%,740px)]"
      }`}
    >
      {plan.map((s, i) => (
        <motion.path
          key={i}
          d={s.d}
          fill="none"
          stroke={accentColor}
          strokeWidth={s.width ?? 22}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0, opacity: 0 }}
          animate={{ pathLength: write ? 1 : 0, opacity: write ? 0.92 : 0 }}
          transition={{
            pathLength: {
              duration: s.writeTime,
              delay: s.start,
              ease: EASE,
            },
            opacity: {
              duration: 0.05,
              delay: s.start,
            },
          }}
        />
      ))}
    </svg>
  );
}

export default NeonScriptPartners;
