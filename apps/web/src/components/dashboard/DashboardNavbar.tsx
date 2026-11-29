'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, LogOut, ChevronRight, ArrowUpRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { ThemeToggle } from '@/components/ThemeToggle';
import { JaliMark } from '@/components/svg/JaliLogo';

interface DashboardNavbarProps {
  onOpenMobileSidebar?: () => void;
}

function getBreadcrumbs(pathname: string): { title: string; parentHref?: string; parentLabel?: string } {
  if (pathname === '/dashboard') {
    return { title: 'Overview' };
  }
  if (pathname === '/dashboard/mcps') {
    return { title: 'My MCPs' };
  }
  if (pathname === '/dashboard/mcps/new') {
    return { title: 'Add MCP', parentHref: '/dashboard/mcps', parentLabel: 'My MCPs' };
  }
  if (pathname === '/dashboard/bundles') {
    return { title: 'My Bundles' };
  }
  if (pathname === '/dashboard/bundles/new') {
    return { title: 'Create Bundle', parentHref: '/dashboard/bundles', parentLabel: 'My Bundles' };
  }
  if (pathname === '/dashboard/saved') {
    return { title: 'Saved Items' };
  }
  if (pathname === '/dashboard/reviews') {
    return { title: 'My Reviews' };
  }
  if (pathname === '/dashboard/recent') {
    return { title: 'Recently Viewed' };
  }
  if (pathname === '/dashboard/analytics') {
    return { title: 'Analytics' };
  }
  if (pathname === '/dashboard/drafts') {
    return { title: 'Drafts' };
  }
  if (pathname === '/dashboard/versions') {
    return { title: 'Version History' };
  }
  if (pathname === '/dashboard/profile') {
    return { title: 'Profile' };
  }
  if (pathname === '/dashboard/settings') {
    return { title: 'Settings' };
  }
  if (pathname === '/dashboard/privacy') {
    return { title: 'Privacy & Security' };
  }
  if (pathname === '/dashboard/help') {
    return { title: 'Help & Docs' };
  }

  const parts = pathname.replace('/dashboard/', '').split('/');
  return {
    title: parts[0]?.charAt(0).toUpperCase() + parts[0]?.slice(1) || 'Workspace',
  };
}

export function DashboardNavbar({ onOpenMobileSidebar }: DashboardNavbarProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const breadcrumb = getBreadcrumbs(pathname || '/dashboard');

  const username = user?.name?.toLowerCase().replace(/\s+/g, '') || 'developer';

  return (
    <header className="sticky top-0 z-30 w-full h-14 bg-achromatic-surface/85 dark:bg-[#000000]/85 backdrop-blur-md border-b border-achromatic-border transition-colors">
      <div className="h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left Section: Mobile Menu Toggle & Minimal Breadcrumb */}
        <div className="flex items-center gap-3 min-w-0">
          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            className="lg:hidden p-1.5 rounded-lg border border-achromatic-border text-achromatic-ink hover:bg-achromatic-bg transition cursor-pointer"
            aria-label="Open sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Mobile Splice Logo -> Quick Back to Home */}
          <Link href="/" className="lg:hidden flex items-center gap-2 shrink-0" title="Go to Splice Homepage">
            <JaliMark className="w-5 h-5 shrink-0 text-achromatic-ink" />
            <span className="font-mono text-xs font-bold text-achromatic-ink">Splice</span>
          </Link>

          {/* Minimal Clean Desktop Breadcrumbs: Splice (Home) / Dashboard / Page Title */}
          <div className="hidden sm:flex items-center gap-2 text-xs font-mono truncate">
            <Link
              href="/"
              className="text-achromatic-muted hover:text-achromatic-ink transition flex items-center gap-1.5 font-medium"
              title="Splice Homepage"
            >
              <JaliMark className="w-4 h-4 shrink-0 text-achromatic-ink" />
              <span>Splice</span>
            </Link>

            <ChevronRight className="w-3.5 h-3.5 text-achromatic-muted/40 shrink-0" />

            <Link
              href="/dashboard"
              className={pathname === '/dashboard' ? 'text-achromatic-ink font-semibold' : 'text-achromatic-muted hover:text-achromatic-ink transition'}
            >
              Dashboard
            </Link>

            {breadcrumb.parentHref && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-achromatic-muted/40 shrink-0" />
                <Link
                  href={breadcrumb.parentHref}
                  className="text-achromatic-muted hover:text-achromatic-ink transition"
                >
                  {breadcrumb.parentLabel}
                </Link>
              </>
            )}

            {pathname !== '/dashboard' && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-achromatic-muted/40 shrink-0" />
                <span className="text-achromatic-ink font-semibold">{breadcrumb.title}</span>
              </>
            )}
          </div>
        </div>

        {/* Right Section: Minimal (Website Link + Theme Toggle + User Avatar Badge + Sign Out) */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Direct Website / Home Link */}
          <Link
            href="/"
            className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-achromatic-border bg-achromatic-surface hover:border-saffron/40 hover:text-saffron text-[11px] font-mono text-achromatic-muted transition shadow-2xs"
            title="Return to Splice Homepage"
          >
            <ArrowUpRight className="w-3.5 h-3.5 text-saffron shrink-0" />
            <span>Website</span>
          </Link>

          {/* Theme Toggle Button */}
          <div className="shrink-0 flex items-center justify-center">
            <ThemeToggle isScrolled={true} />
          </div>

          {/* User Account Status Pill (Avatar + Username) */}
          {user && (
            <div className="flex items-center gap-1.5">
              <Link
                href="/dashboard/profile"
                className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-achromatic-border bg-achromatic-surface text-xs font-mono text-achromatic-ink hover:border-saffron/40 hover:text-saffron transition shadow-2xs"
                title={`Signed in as ${user.name} — View Profile`}
              >
                {user.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.avatarUrl}
                    alt={user.name || 'User'}
                    className="w-4 h-4 rounded-full object-cover shrink-0"
                  />
                ) : (
                  <span className="h-1.5 w-1.5 rounded-full bg-saffron shrink-0" />
                )}
                <span className="font-semibold truncate max-w-[120px] sm:max-w-[160px]">
                  {username}
                </span>
              </Link>

              {/* Sign Out Button */}
              <button
                type="button"
                onClick={() => logout()}
                className="p-1.5 text-achromatic-muted hover:text-red-500 rounded-lg hover:bg-achromatic-bg transition cursor-pointer"
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
