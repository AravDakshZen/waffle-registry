import React from "react";
import { useNavigation } from "react-router";

/**
 * Top navigation progress bar shown during route transitions
 */
export function RouteProgressBar() {
  const navigation = useNavigation();
  const isNavigating = navigation.state !== "idle";

  if (!isNavigating) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[9999] h-[2px] overflow-hidden bg-foreground/10 pointer-events-none"
    >
      <div className="h-full w-full bg-foreground/70 origin-left animate-pulse" />
    </div>
  );
}

/**
 * Shared Navbar skeleton shell
 */
export function NavbarSkeleton() {
  return (
    <header className="sticky top-0 z-30 flex h-[60px] w-full items-center justify-between border-b border-foreground/[0.08] bg-background/80 px-4 lg:px-8 backdrop-blur-md">
      <div className="flex items-center gap-6">
        <div className="h-6 w-20 rounded bg-foreground/10 animate-pulse" />
        <div className="hidden md:flex items-center gap-2">
          <div className="h-7 w-16 rounded-full bg-foreground/[0.06] animate-pulse" />
          <div className="h-7 w-24 rounded-full bg-foreground/[0.06] animate-pulse" />
          <div className="h-7 w-24 rounded-full bg-foreground/[0.06] animate-pulse" />
          <div className="h-7 w-16 rounded-full bg-foreground/[0.06] animate-pulse" />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className="h-8 w-24 rounded-full bg-foreground/[0.06] animate-pulse" />
        <div className="h-8 w-8 rounded-full bg-foreground/[0.06] animate-pulse" />
      </div>
    </header>
  );
}

/**
 * Shared Sidebar skeleton shell
 */
export function SidebarSkeleton() {
  return (
    <aside
      className="hidden shrink-0 h-full overflow-hidden lg:block border-r border-foreground/[0.08] p-5 w-[272px] animate-pulse"
      aria-hidden="true"
    >
      <div className="h-4 w-28 rounded bg-foreground/10 mb-4" />
      <div className="flex flex-col gap-2">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="h-6 rounded-lg bg-foreground/[0.05]" style={{ width: `${60 + (i % 4) * 10}%` }} />
        ))}
      </div>
    </aside>
  );
}

/**
 * Skeleton for HomePage
 */
export function HomeSkeleton() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground antialiased">
      <NavbarSkeleton />
      <main className="mx-auto max-w-7xl px-4 lg:px-8 pt-12 pb-20">
        {/* Hero header skeleton */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16 animate-pulse">
          <div className="h-4 w-32 rounded-full bg-foreground/10 mb-4" />
          <div className="h-12 w-3/4 rounded-xl bg-foreground/10 mb-4" />
          <div className="h-5 w-2/3 rounded-lg bg-foreground/[0.06] mb-8" />
          <div className="flex items-center gap-3">
            <div className="h-10 w-36 rounded-full bg-foreground/10" />
            <div className="h-10 w-36 rounded-full bg-foreground/[0.06]" />
          </div>
        </div>

        {/* Hero Showcase Grid skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl border border-foreground/[0.08] bg-foreground/[0.03] p-4 flex flex-col gap-3"
            >
              <div className="aspect-[16/10] rounded-xl bg-foreground/[0.06]" />
              <div className="h-4 w-1/2 rounded bg-foreground/10" />
              <div className="h-3 w-3/4 rounded bg-foreground/[0.05]" />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

/**
 * Skeleton for ComponentsPage
 */
export function ComponentsSkeleton() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground antialiased flex flex-col">
      <NavbarSkeleton />
      <div className="relative flex flex-1 w-full overflow-hidden">
        <SidebarSkeleton />
        <main className="flex-1 p-5 lg:p-8 overflow-y-auto">
          {/* Header controls skeleton */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 animate-pulse">
            <div className="h-8 w-44 rounded bg-foreground/10" />
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="h-9 w-60 rounded-full bg-foreground/[0.06]" />
              <div className="h-9 w-36 rounded-full bg-foreground/[0.06]" />
            </div>
          </div>

          {/* Cards grid skeleton */}
          <div className="grid grid-cols-1 gap-3 @md:grid-cols-2 @3xl:grid-cols-3 animate-pulse">
            {Array.from({ length: 9 }).map((_, i) => (
              <div
                key={i}
                className="raised border border-foreground/[0.08] bg-foreground/[0.04] rounded-[24px] p-[5px]"
              >
                <div className="aspect-[4/3] rounded-[18px] bg-foreground/[0.06]" />
                <div className="flex items-start justify-between gap-3 px-3 pb-2.5 pt-3">
                  <div className="space-y-1.5 w-full">
                    <div className="h-4 w-32 rounded bg-foreground/10" />
                    <div className="h-3 w-20 rounded bg-foreground/10" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

/**
 * Skeleton for LandingPagesPage
 */
export function LandingPagesSkeleton() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground antialiased flex flex-col">
      <NavbarSkeleton />
      <div className="relative flex flex-1 w-full overflow-hidden">
        <SidebarSkeleton />
        <main className="flex-1 p-5 lg:p-8 overflow-y-auto">
          {/* Header controls skeleton */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 animate-pulse">
            <div className="h-8 w-44 rounded bg-foreground/10" />
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="h-9 w-60 rounded-full bg-foreground/[0.06]" />
              <div className="h-9 w-36 rounded-full bg-foreground/[0.06]" />
            </div>
          </div>

          {/* 2-column Landing Pages Cards Grid skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 animate-pulse">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="relative flex flex-col rounded-2xl border border-foreground/[0.08] bg-[color-mix(in_srgb,var(--foreground)_2%,var(--background))] p-4"
              >
                <div className="flex items-center justify-between gap-3 pb-3">
                  <div className="h-5 w-36 rounded bg-foreground/10" />
                  <div className="h-4 w-12 rounded bg-foreground/10" />
                </div>
                <div className="w-full aspect-[16/9] rounded-xl bg-foreground/[0.06]" />
                <div className="flex items-center justify-between pt-3 mt-auto">
                  <div className="h-4 w-24 rounded bg-foreground/10" />
                  <div className="h-8 w-28 rounded-full bg-foreground/10" />
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

/**
 * Skeleton for DashboardsPage
 */
export function DashboardsSkeleton() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground antialiased flex flex-col">
      <NavbarSkeleton />
      <div className="relative flex flex-1 w-full overflow-hidden">
        <SidebarSkeleton />
        <main className="flex-1 p-5 lg:p-8 overflow-y-auto">
          {/* Header Skeleton */}
          <div className="mb-8 space-y-2 animate-pulse">
            <div className="h-9 w-52 rounded-xl bg-foreground/10" />
            <div className="h-4 w-96 rounded-lg bg-foreground/[0.06]" />
          </div>

          {/* Active Toolbar Skeleton */}
          <div className="mb-4 flex items-center justify-between gap-4 animate-pulse">
            <div className="flex items-center gap-3">
              <div className="h-7 w-48 rounded bg-foreground/10" />
              <div className="h-5 w-12 rounded bg-foreground/[0.06]" />
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-28 rounded-full bg-foreground/[0.06]" />
              <div className="h-8 w-32 rounded-full bg-foreground/10" />
            </div>
          </div>

          {/* Large Preview Box Skeleton */}
          <div className="w-full aspect-[16/10] min-h-[500px] rounded-2xl border border-foreground/[0.08] bg-[#070709] p-6 animate-pulse flex flex-col gap-4">
            <div className="h-6 w-1/3 rounded bg-foreground/10" />
            <div className="flex-1 rounded-xl bg-foreground/[0.04]" />
          </div>

          {/* Horizontal Rail Skeleton */}
          <div className="mt-6 flex items-center gap-3 overflow-hidden animate-pulse">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[16/10] w-[180px] shrink-0 rounded-xl bg-foreground/[0.05] border border-foreground/[0.08]"
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

/**
 * Skeleton for PricingPage
 */
export function PricingSkeleton() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground antialiased flex flex-col">
      <NavbarSkeleton />
      <main className="mx-auto max-w-6xl px-4 lg:px-8 pt-12 pb-20 w-full">
        {/* Header skeleton */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16 animate-pulse">
          <div className="h-4 w-28 rounded-full bg-foreground/10 mb-4" />
          <div className="h-10 w-3/4 rounded-xl bg-foreground/10 mb-4" />
          <div className="h-4 w-2/3 rounded-lg bg-foreground/[0.06]" />
        </div>

        {/* 3 Tier Cards skeleton */}
        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3 animate-pulse">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="flex flex-col justify-between rounded-3xl border border-foreground/[0.08] bg-foreground/[0.03] p-7 min-h-[460px]"
            >
              <div className="space-y-4">
                <div className="h-6 w-24 rounded-full bg-foreground/10" />
                <div className="h-8 w-32 rounded bg-foreground/10" />
                <div className="h-4 w-full rounded bg-foreground/[0.06]" />
                <div className="h-4 w-4/5 rounded bg-foreground/[0.06]" />
                <div className="pt-4 space-y-2.5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <div key={j} className="h-3 w-full rounded bg-foreground/[0.05]" />
                  ))}
                </div>
              </div>
              <div className="h-11 w-full rounded-full bg-foreground/10 mt-8" />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

/**
 * Skeleton for ComponentDetailPage
 */
export function ComponentDetailSkeleton() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground antialiased flex flex-col">
      <NavbarSkeleton />
      <div className="relative flex flex-1 h-[calc(100vh-60px)] w-full overflow-hidden">
        <SidebarSkeleton />
        <main className="flex-1 flex flex-col lg:flex-row h-full overflow-hidden animate-pulse">
          {/* Center Preview Panel skeleton */}
          <div className="flex-1 flex flex-col border-b lg:border-b-0 lg:border-r border-foreground/[0.08] p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="space-y-2">
                <div className="h-6 w-48 rounded bg-foreground/10" />
                <div className="h-3 w-28 rounded bg-foreground/[0.06]" />
              </div>
              <div className="flex items-center gap-2">
                <div className="h-8 w-20 rounded-full bg-foreground/[0.06]" />
                <div className="h-8 w-20 rounded-full bg-foreground/[0.06]" />
              </div>
            </div>
            <div className="flex-1 min-h-[360px] rounded-2xl border border-foreground/[0.08] bg-foreground/[0.03] flex items-center justify-center p-8">
              <div className="h-10 w-10 rounded-full bg-foreground/10 animate-ping" />
            </div>
          </div>

          {/* Right Code/Details Panel skeleton */}
          <div className="w-full lg:w-[420px] shrink-0 p-6 flex flex-col gap-4 overflow-y-auto bg-foreground/[0.02]">
            <div className="flex items-center justify-between pb-3 border-b border-foreground/[0.08]">
              <div className="h-5 w-24 rounded bg-foreground/10" />
              <div className="h-7 w-20 rounded-lg bg-foreground/10" />
            </div>
            <div className="space-y-2 pt-2">
              <div className="h-4 w-full rounded bg-foreground/[0.06]" />
              <div className="h-4 w-5/6 rounded bg-foreground/[0.06]" />
              <div className="h-4 w-4/6 rounded bg-foreground/[0.06]" />
            </div>
            <div className="mt-4 flex-1 min-h-[220px] rounded-xl bg-foreground/[0.05] p-4 font-mono space-y-2">
              <div className="h-3 w-3/4 rounded bg-foreground/[0.08]" />
              <div className="h-3 w-1/2 rounded bg-foreground/[0.08]" />
              <div className="h-3 w-2/3 rounded bg-foreground/[0.08]" />
              <div className="h-3 w-1/3 rounded bg-foreground/[0.08]" />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
