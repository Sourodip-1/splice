'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Cpu,
  Layers,
  PackagePlus,
  PlusCircle,
  Bookmark,
  MessageSquare,
  Clock,
  BarChart3,
  FileEdit,
  History,
  User,
  Settings,
  Shield,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Menu,
  X,
  Compass,
  ShieldCheck,
  Globe
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { JaliMark } from '@/components/svg/JaliLogo';

interface NavSection {
  title: string;
  items: {
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
  }[];
}

const NAV_SECTIONS: NavSection[] = [
  {
    title: 'WORKSPACE',
    items: [
      { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
      { label: 'My MCPs', href: '/dashboard/mcps', icon: Cpu },
      { label: 'My Bundles', href: '/dashboard/bundles', icon: Layers },
      { label: 'Add MCP', href: '/dashboard/mcps/new', icon: PlusCircle },
      { label: 'Create Bundle', href: '/dashboard/bundles/new', icon: PackagePlus },
    ],
  },
  {
    title: 'LIBRARY',
    items: [
      { label: 'Saved Items', href: '/dashboard/saved', icon: Bookmark },
      { label: 'My Reviews', href: '/dashboard/reviews', icon: MessageSquare },
      { label: 'Recently Viewed', href: '/dashboard/recent', icon: Clock },
    ],
  },
  {
    title: 'MANAGEMENT',
    items: [
      { label: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
      { label: 'Drafts', href: '/dashboard/drafts', icon: FileEdit },
      { label: 'Version History', href: '/dashboard/versions', icon: History },
    ],
  },
  {
    title: 'ACCOUNT',
    items: [
      { label: 'Profile', href: '/dashboard/profile', icon: User },
      { label: 'Settings', href: '/dashboard/settings', icon: Settings },
      { label: 'Privacy & Security', href: '/dashboard/privacy', icon: Shield },
      { label: 'Help & Docs', href: '/dashboard/help', icon: HelpCircle },
      { label: 'Splice Website', href: '/', icon: Globe },
    ],
  },
];

interface DashboardSidebarProps {
  isMobileOpen?: boolean;
  setIsMobileOpen?: (open: boolean) => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export function DashboardSidebar({
  isMobileOpen: controlledMobileOpen,
  setIsMobileOpen: setControlledMobileOpen,
  isCollapsed: controlledCollapsed,
  onToggleCollapse,
}: DashboardSidebarProps = {}) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  // Desktop collapse state (controlled by layout when provided, with local fallback)
  const [internalCollapsed, setInternalCollapsed] = useState(false);
  const [internalMobileOpen, setInternalMobileOpen] = useState(false);

  const isCollapsed = controlledCollapsed !== undefined ? controlledCollapsed : internalCollapsed;
  const isMobileOpen = controlledMobileOpen !== undefined ? controlledMobileOpen : internalMobileOpen;
  const setIsMobileOpen = setControlledMobileOpen || setInternalMobileOpen;

  useEffect(() => {
    if (controlledCollapsed !== undefined) return;
    const saved = localStorage.getItem('splice_sidebar_collapsed');
    if (saved !== null) {
      setInternalCollapsed(saved === 'true');
    }
  }, [controlledCollapsed]);

  const toggleCollapse = () => {
    if (onToggleCollapse) {
      onToggleCollapse();
      return;
    }
    const next = !internalCollapsed;
    setInternalCollapsed(next);
    localStorage.setItem('splice_sidebar_collapsed', String(next));
  };

  // Close mobile drawer on route change
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname, setIsMobileOpen]);

  const username = user?.name?.toLowerCase().replace(/\s+/g, '-') || 'developer';

  return (
    <>
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-xs"
        />
      )}

      {/* Sidebar Container */}
      <aside
        data-lenis-prevent="true"
        onWheel={(e) => e.stopPropagation()}
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col h-screen bg-achromatic-surface border-r border-achromatic-border overscroll-contain overflow-hidden transition-[width,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isMobileOpen
            ? 'translate-x-0 w-72 shadow-2xl'
            : '-translate-x-full lg:translate-x-0'
          } ${isCollapsed ? 'lg:w-20' : 'lg:w-64'}`}
      >
        {/* Top Header / Brand */}
        <div className="shrink-0 flex items-center justify-between px-3.5 py-4 border-b border-achromatic-border h-16">
          {isCollapsed ? (
            <button
              type="button"
              onClick={toggleCollapse}
              className="group relative flex items-center justify-center w-12 h-12 rounded-xl hover:bg-saffron/10 transition cursor-pointer mx-auto"
              title="Expand sidebar"
            >
              <JaliMark
                className="w-7 h-7 shrink-0 text-achromatic-ink transition-all duration-200 group-hover:scale-0 group-hover:opacity-0"
              />
              <ChevronRight className="w-5 h-5 text-saffron absolute inset-0 m-auto scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-200" />
            </button>
          ) : (
            <>
              <Link
                href="/"
                className="flex items-center gap-2.5 overflow-hidden group"
                title="Return to Splice Homepage"
              >
                <JaliMark
                  className="w-7 h-7 shrink-0 text-achromatic-ink"
                />
                <div className="flex flex-col min-w-0">
                  <span className="font-mono text-sm font-bold tracking-tight text-achromatic-ink truncate group-hover:text-saffron transition">
                    Splice Studio
                  </span>
                  <span className="text-[10px] font-mono text-achromatic-muted group-hover:text-achromatic-ink transition flex items-center gap-0.5">
                    ← Splice Home
                  </span>
                </div>
              </Link>

              {/* Desktop Collapse Toggle */}
              <button
                type="button"
                onClick={toggleCollapse}
                className="hidden lg:flex p-1.5 rounded-lg border border-achromatic-border text-achromatic-muted hover:text-achromatic-ink hover:bg-achromatic-bg transition cursor-pointer"
                title="Collapse sidebar"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Mobile Drawer Close Button */}
              <button
                type="button"
                onClick={() => setIsMobileOpen(false)}
                className="lg:hidden p-1.5 rounded-lg border border-achromatic-border text-achromatic-muted hover:text-achromatic-ink hover:bg-achromatic-bg transition cursor-pointer"
                title="Close sidebar"
              >
                <X className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* Cowork Marketplace Link Pill */}
        <div className="shrink-0 p-3">
          <Link
            href="/cowork"
            className={`flex items-center rounded-xl border border-saffron/30 bg-saffron/5 hover:bg-saffron/10 text-saffron text-xs font-mono transition-colors overflow-hidden ${isCollapsed ? 'w-10 h-10 mx-auto justify-center gap-0 px-0' : 'gap-2.5 px-3.5 py-2'
              }`}
            title="Explore Public Marketplace"
          >
            <Compass className="w-4 h-4 shrink-0" />
            <span
              className={`font-semibold whitespace-nowrap transition-opacity duration-200 ${isCollapsed ? 'hidden' : 'opacity-100'
                }`}
            >
              Explore CoWork
            </span>
          </Link>
        </div>

        {/* Navigation Links Scrollable with sidebar-bg blur edge */}
        <div className="relative flex-1 min-h-0 flex flex-col">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-10 h-6 bg-gradient-to-b from-achromatic-surface via-achromatic-surface/80 to-transparent"
          />
          <div
            data-lenis-prevent="true"
            onWheel={(e) => e.stopPropagation()}
            className="flex-1 min-h-0 px-3 py-4 space-y-6 overflow-y-auto overflow-x-hidden overscroll-contain no-scrollbar"
            style={{ overscrollBehavior: 'contain' }}
          >
            {NAV_SECTIONS.map((section) => (
              <div key={section.title}>
                <h4
                  className={`px-3 mb-2 text-[10px] font-mono font-semibold uppercase tracking-wider text-achromatic-muted whitespace-nowrap transition-opacity duration-200 ${isCollapsed ? 'opacity-0 h-0 mb-0 overflow-hidden' : 'opacity-100'
                    }`}
                >
                  {section.title}
                </h4>

                <div className="space-y-1">
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center rounded-xl text-xs font-mono transition-colors overflow-hidden ${isCollapsed
                            ? 'w-10 h-10 mx-auto justify-center gap-0 px-0'
                            : 'gap-3 px-3.5 py-2'
                          } ${isActive
                            ? 'bg-saffron text-white font-semibold shadow-xs'
                            : 'text-achromatic-muted hover:text-achromatic-ink hover:bg-achromatic-bg'
                          }`}
                        title={item.label}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : ''}`} />
                        <span
                          className={`truncate whitespace-nowrap transition-opacity duration-200 ${isCollapsed ? 'hidden' : 'flex-1 opacity-100'
                            }`}
                        >
                          {item.label}
                        </span>
                        {!isCollapsed && item.badge && (
                          <span className="px-1.5 py-0.2 rounded text-[10px] bg-black/10 dark:bg-white/10">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-6 bg-gradient-to-t from-achromatic-surface via-achromatic-surface/80 to-transparent"
          />
        </div>

        {/* Bottom User Bar */}
        <div className="shrink-0 p-3 border-t border-achromatic-border bg-achromatic-bg/50">
          <div className={`flex items-center justify-between gap-2 ${isCollapsed ? 'flex-col' : ''}`}>
            <Link
              href="/dashboard/profile"
              className={`flex items-center gap-2.5 min-w-0 ${isCollapsed ? 'justify-center' : ''}`}
              title={user?.name || 'User Profile'}
            >
              <div className="w-8 h-8 rounded-full border border-achromatic-border bg-achromatic-surface flex items-center justify-center shrink-0 font-mono text-xs font-bold text-saffron overflow-hidden">
                {user?.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={user.avatarUrl}
                    alt={user.name || 'User'}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  user?.name?.slice(0, 2).toUpperCase() || 'SP'
                )}
              </div>

              {!isCollapsed && (
                <div className="min-w-0">
                  <div className="text-xs font-mono font-bold text-achromatic-ink truncate flex items-center gap-1">
                    <span>{user?.name || 'Developer'}</span>
                    <ShieldCheck className="w-3 h-3 text-saffron shrink-0" />
                  </div>
                  <div className="text-[10px] font-mono text-achromatic-muted truncate">
                    @{username}
                  </div>
                </div>
              )}
            </Link>

            <button
              type="button"
              onClick={() => logout()}
              className="p-2 text-achromatic-muted hover:text-red-500 rounded-lg hover:bg-achromatic-bg transition cursor-pointer"
              title="Sign out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

