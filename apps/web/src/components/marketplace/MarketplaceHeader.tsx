'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { ChakraWeaveButton } from '@/components/CraftButtons';

export function MarketplaceHeader({
  totalMcps = 0,
  totalBundles = 0,
}: {
  totalMcps?: number;
  totalBundles?: number;
}) {
  const { isAuthenticated } = useAuth();

  return (
    <div className="pb-6 border-b border-achromatic-border">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-achromatic-ink tracking-[-0.03em]">
            {totalMcps > 0 ? 'MCP Marketplace' : 'CoWork Bundles'}
          </h1>

          <p className="font-sans text-xs sm:text-sm text-achromatic-muted mt-1.5 max-w-lg">
            {totalMcps > 0
              ? `${totalMcps.toLocaleString()} published MCP servers and ${totalBundles.toLocaleString()} multi-tool bundles, ready for Cursor, Claude, Antigravity, and VS Code.`
              : `${totalBundles.toLocaleString()} multi-tool CoWork bundles, ready for Cursor, Claude, Antigravity, and VS Code.`}
          </p>
        </div>

        {/* Action Buttons: Submit MCP + Create Bundle */}
        <div className="shrink-0 flex items-center gap-3">
          {totalMcps > 0 && (
            <ChakraWeaveButton
              href={isAuthenticated ? "/dashboard/mcps/new" : "/login?redirect=/dashboard/mcps/new"}
            >
              Submit MCP
            </ChakraWeaveButton>
          )}
          <ChakraWeaveButton
            href={isAuthenticated ? "/dashboard/bundles/new" : "/login?redirect=/dashboard/bundles/new"}
          >
            Create Bundle
          </ChakraWeaveButton>
        </div>
      </div>
    </div>
  );
}
