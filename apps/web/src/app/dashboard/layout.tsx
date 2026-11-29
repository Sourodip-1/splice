'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardSidebar } from '@/components/dashboard/DashboardSidebar';
import { DashboardNavbar } from '@/components/dashboard/DashboardNavbar';
import { OnboardingModal } from '@/components/onboarding/OnboardingModal';
import { SpliceLoader } from '@/components/SpliceLoader';
import { useAuth } from '@/context/AuthContext';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, isAuthenticated, loading } = useAuth();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [checkingOnboarding, setCheckingOnboarding] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('splice_sidebar_collapsed');
    if (saved !== null) {
      setIsSidebarCollapsed(saved === 'true');
    }
  }, []);

  const handleToggleSidebar = () => {
    setIsSidebarCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem('splice_sidebar_collapsed', String(next));
      return next;
    });
  };

  // Authentication gating
  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.replace('/login?redirect=/dashboard');
    }
  }, [loading, isAuthenticated, router]);

  // Check if first-time user needs onboarding
  useEffect(() => {
    async function checkUserOnboarding() {
      if (!isAuthenticated || !user) {
        setCheckingOnboarding(false);
        return;
      }

      try {
        const res = await fetch('/api/user/profile');
        if (res.ok) {
          const data = await res.json();
          if (data.profile && data.profile.onboarded === false) {
            setShowOnboarding(true);
          }
        }
      } catch (err) {
        console.error('Failed to check onboarding state:', err);
      } finally {
        setCheckingOnboarding(false);
      }
    }

    if (isAuthenticated) {
      checkUserOnboarding();
    }
  }, [isAuthenticated, user]);

  if (loading || (isAuthenticated && checkingOnboarding)) {
    return (
      <div className="min-h-screen bg-achromatic-bg text-achromatic-ink flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <SpliceLoader className="w-12 h-12" />
          <p className="font-mono text-xs text-achromatic-muted">Loading your workspace...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-achromatic-bg text-achromatic-ink flex flex-col">
      <DashboardSidebar
        isMobileOpen={isMobileSidebarOpen}
        setIsMobileOpen={setIsMobileSidebarOpen}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={handleToggleSidebar}
      />

      {/* Main Content Area next to Sidebar */}
      <div
        className={`${
          isSidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64'
        } transition-[padding-left] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex-1 flex flex-col min-h-screen min-w-0 overflow-x-hidden`}
      >
        {/* Dedicated SaaS Dashboard Top Navbar */}
        <DashboardNavbar onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)} />

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </main>
      </div>

      {/* Onboarding Wizard Modal */}
      <OnboardingModal
        isOpen={showOnboarding}
        onComplete={() => setShowOnboarding(false)}
      />
    </div>
  );
}

