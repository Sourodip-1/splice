'use client';

import React, { useState, useId } from 'react';
import Link from 'next/link';
import { ExternalLink, Zap, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import { McpIcon } from '@/components/svg/McpBrandIcons';
import { plinthCardVariants, rubberySpring, bouncySpring } from '@/lib/animate-ui';

export interface MandapaPlinthCardProps {
  id?: string;
  title?: string;
  slug?: string;
  savings?: string;
  description?: string;
  endpoints?: number | string;
  tokens?: string;
  cli?: string;
  githubUrl?: string;
  category?: string;
  isCommunity?: boolean;
  isRawMode?: boolean;
  onToggleMode?: (e: React.MouseEvent) => void;
  onInspect?: () => void;
  onSandbox?: () => void;
  sandboxHref?: string;
  onCopyCli?: (e: React.MouseEvent) => void;
}

/**
 * MandapaPlinthCard — Mandapa Plinth (Splice Terracotta · Obsidian Dark / Ivory Light)
 * Designed with Indian architectural geometry, clipped kala-mandapa motif,
 * high-craft SVG icon integration, and theme-adaptive Obsidian Dark / Ivory styling.
 */
export function MandapaPlinthCard({
  title = '1Forge Finance APIs',
  slug = '/1forge-com',
  savings = '29.6% saved',
  description = 'Stock and Forex Data and Realtime Quotes',
  endpoints = 2,
  tokens = '380 tokens',
  cli = 'npx @postpipe/splice serve 1forge-com',
  githubUrl,
  category,
  isCommunity = false,
  isRawMode = false,
  onToggleMode,
  onInspect,
  onSandbox,
  sandboxHref,
  onCopyCli,
}: MandapaPlinthCardProps) {
  const [copied, setCopied] = useState(false);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gradId = `kala-mandapa-${reactId}`;

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(cli);
    setCopied(true);
    if (onCopyCli) onCopyCli(e);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <motion.article
      onClick={onInspect}
      variants={plinthCardVariants}
      initial="initial"
      animate="animate"
      whileHover="hover"
      whileTap="tap"
      className="group relative flex flex-col justify-between overflow-hidden border cursor-pointer bg-[#FAF9F6] dark:bg-[#0F0F0F] border-[#E5DFD5] dark:border-[#222222] text-[#1A1816] dark:text-[#F4F4F5] hover:border-[#F05A28]/40 dark:hover:border-[#F05A28]/40 shadow-sm"
    >
      {/* Clipped Grainy SVG Motif (Grain OFF) */}
      <svg
        className="pointer-events-none absolute top-2 right-2 h-20 w-20 opacity-20 dark:opacity-25 transition-opacity group-hover:opacity-45"
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="15%" stopColor="#FFFFFF" />
            <stop offset="38%" stopColor="#F6916E" />
            <stop offset="70%" stopColor="#F05A28" />
            <stop offset="100%" stopColor="#A6330E" />
          </linearGradient>
        </defs>
        <g fill={`url(#${gradId})`}>
          <path d="M50 8 C58 24 61 42 50 62 C39 42 42 24 50 8 Z" />
          <path d="M43 58 C31 51 22 39 20 24 C32 28 40 40 43 58 Z" />
          <path d="M57 58 C69 51 78 39 80 24 C68 28 60 40 57 58 Z" />
        </g>
      </svg>

      <div className="relative z-10 flex flex-col gap-4 p-5 h-full justify-between">
        <div className="space-y-3.5">
          {/* Header Row: MCP Logo, Title, Slug, Savings Badge */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <motion.div
                whileHover={{ rotate: [-2, 2, 0], scale: 1.1, transition: rubberySpring }}
                className="w-8 h-8 rounded-sm p-1.5 border border-[#E5DFD5] dark:border-[#222222] bg-white dark:bg-[#0B0B0B] flex items-center justify-center shrink-0 shadow-sm"
              >
                <McpIcon
                  slug={slug}
                  title={title}
                  githubUrl={githubUrl}
                  className="w-5 h-5"
                />
              </motion.div>
              <div className="min-w-0">
                <h3 className="truncate text-sm font-semibold text-[#1A1816] dark:text-[#F4F4F5] group-hover:text-[#F05A28] transition-colors">
                  {title}
                </h3>
                <p className="mt-0.5 truncate font-mono text-xs text-[#71717A]">
                  {slug}
                </p>
              </div>
            </div>

            {savings && (
              <motion.span
                whileHover={{ scale: 1.08, transition: rubberySpring }}
                className="shrink-0 border px-2 py-1 font-mono text-[11px]"
                style={{
                  color: '#F05A28',
                  backgroundColor: 'rgba(240, 90, 40, 0.10)',
                  borderColor: 'rgba(240, 90, 40, 0.36)',
                }}
              >
                {savings}
              </motion.span>
            )}
          </div>

          {/* Description */}
          <p className="line-clamp-2 text-xs text-[#55524E] dark:text-[#A1A1AA] leading-relaxed min-h-[32px]">
            {description}
          </p>

          {/* Mode Selector (Community) OR Metrics Grid (Thin Splices) */}
          {isCommunity && onToggleMode ? (
            <div
              className="flex items-center justify-between border border-[#E5DFD5] dark:border-[#222222] p-1 bg-[#F5F2EB] dark:bg-[#0B0B0B]"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={onToggleMode}
                className={`flex-1 text-[10px] font-mono py-1 px-1.5 transition text-center inline-flex items-center justify-center gap-1 ${
                  !isRawMode
                    ? 'bg-[#F05A28] text-white font-bold'
                    : 'text-[#71717A] hover:text-[#1A1816] dark:hover:text-[#F4F4F5]'
                }`}
              >
                <Zap className="h-3 w-3" />
                <span>Code Mode (380 tok)</span>
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={onToggleMode}
                className={`flex-1 text-[10px] font-mono py-1 px-1.5 transition text-center inline-flex items-center justify-center gap-1 ${
                  isRawMode
                    ? 'bg-[#E5DFD5] dark:bg-[#222222] text-[#1A1816] dark:text-[#F4F4F5] font-bold'
                    : 'text-[#71717A] hover:text-[#1A1816] dark:hover:text-[#F4F4F5]'
                }`}
              >
                <FileText className="h-3 w-3" />
                <span>Raw MCP (~16k tok)</span>
              </motion.button>
            </div>
          ) : (
            <div
              className="grid grid-cols-2 gap-4 border px-3.5 py-2.5 bg-[#F5F2EB] dark:bg-[#0B0B0B] border-[#E5DFD5] dark:border-[#222222]"
            >
              <div>
                <div className="font-mono text-[10px] uppercase text-[#71717A]">
                  Endpoints
                </div>
                <div className="mt-0.5 font-mono text-xs font-semibold text-[#1A1816] dark:text-[#F4F4F5]">
                  {endpoints}
                </div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase text-[#71717A]">
                  Schema Context
                </div>
                <div className="mt-0.5 font-mono text-xs font-semibold text-emerald-600 dark:text-[#10B981]">
                  {tokens}
                </div>
              </div>
            </div>
          )}

          {/* Copy CLI Bar with spring click feedback */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.01, transition: rubberySpring }}
            whileTap={{ scale: 0.98, transition: bouncySpring }}
            onClick={handleCopy}
            className="flex w-full items-center justify-between border px-3 py-2 text-left font-mono text-[11.5px] transition-colors bg-[#F5F2EB] dark:bg-[#0B0B0B]"
            style={{
              borderColor: copied ? '#10B981' : undefined,
            }}
          >
            <span className="truncate text-[#1A1816] dark:text-[#F4F4F5]">{cli}</span>
            <span
              className="ml-2 text-[10px] shrink-0 font-medium"
              style={{ color: copied ? '#10B981' : '#71717A' }}
            >
              {copied ? 'Copied' : 'Copy'}
            </span>
          </motion.button>
        </div>

        {/* Action Buttons Row */}
        <div
          className="flex items-center justify-between gap-2 pt-2 border-t border-[#E5DFD5] dark:border-[#222222]"
          onClick={(e) => e.stopPropagation()}
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.05, y: -1, transition: rubberySpring }}
            whileTap={{ scale: 0.94 }}
            onClick={handleCopy}
            className="border px-2.5 py-1.5 text-xs font-mono transition-colors bg-[#F5F2EB] dark:bg-[#0B0B0B] border-[#E5DFD5] dark:border-[#222222] text-[#55524E] dark:text-[#A1A1AA] hover:text-[#1A1816] dark:hover:text-white hover:border-[#F05A28]/40"
          >
            {copied ? 'Copied CLI' : 'Run CLI'}
          </motion.button>

          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.05, y: -1, transition: rubberySpring }}
              whileTap={{ scale: 0.94 }}
              onClick={onInspect}
              className="border px-2.5 py-1.5 text-xs font-mono transition-colors bg-[#F5F2EB] dark:bg-[#0B0B0B] border-[#E5DFD5] dark:border-[#222222] text-[#55524E] dark:text-[#A1A1AA] hover:text-[#1A1816] dark:hover:text-white"
            >
              Inspect
            </motion.button>

            {sandboxHref ? (
              <motion.div
                whileHover={{ scale: 1.05, y: -1, transition: rubberySpring }}
                whileTap={{ scale: 0.94 }}
              >
                <Link
                  href={sandboxHref}
                  className="px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 inline-flex items-center gap-1 shadow-sm"
                  style={{ backgroundColor: '#F05A28' }}
                >
                  <span>Sandbox</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </motion.div>
            ) : githubUrl ? (
              <motion.a
                whileHover={{ scale: 1.05, y: -1, transition: rubberySpring }}
                whileTap={{ scale: 0.94 }}
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 inline-flex items-center gap-1 shadow-sm"
                style={{ backgroundColor: '#F05A28' }}
              >
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3" />
              </motion.a>
            ) : (
              <motion.button
                type="button"
                whileHover={{ scale: 1.05, y: -1, transition: rubberySpring }}
                whileTap={{ scale: 0.94 }}
                onClick={onSandbox}
                className="px-3 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 shadow-sm"
                style={{ backgroundColor: '#F05A28' }}
              >
                Sandbox &rarr;
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default MandapaPlinthCard;
