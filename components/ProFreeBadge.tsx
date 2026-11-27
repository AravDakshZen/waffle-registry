import React from "react";

interface ProFreeBadgeProps {
  isPro?: boolean;
  className?: string;
}

export function ProFreeBadge({ isPro, className = "" }: ProFreeBadgeProps) {
  if (isPro) {
    return (
      <span
        aria-label="Pro — paid item"
        className={`group/pro relative inline-flex shrink-0 items-center overflow-hidden rounded-[5px] border border-amber-600/45 bg-gradient-to-b from-amber-400/[0.32] via-amber-400/[0.18] to-amber-500/[0.1] px-[6px] pb-[3px] pt-[3px] text-[9px] font-semibold uppercase leading-none tracking-[0.09em] text-amber-800 dark:border-amber-300/[0.22] dark:from-amber-200/[0.16] dark:via-amber-300/[0.07] dark:to-amber-400/[0.03] dark:text-amber-200/90 ${className}`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-amber-400/40 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full group-hover/pro:translate-x-full motion-reduce:hidden dark:via-amber-100/30"
        />
        <span className="relative">Pro</span>
      </span>
    );
  }

  return (
    <span
      aria-label="Free — no purchase needed"
      className={`group/free relative inline-flex shrink-0 items-center overflow-hidden rounded-[5px] border border-emerald-600/45 bg-gradient-to-b from-emerald-400/[0.32] via-emerald-400/[0.18] to-emerald-500/[0.1] px-[6px] pb-[3px] pt-[3px] text-[9px] font-semibold uppercase leading-none tracking-[0.09em] text-emerald-800 dark:border-emerald-300/[0.22] dark:from-emerald-200/[0.16] dark:via-emerald-300/[0.07] dark:to-emerald-400/[0.03] dark:text-emerald-200/90 ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-emerald-400/40 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full group-hover/free:translate-x-full motion-reduce:hidden dark:via-emerald-100/30"
      />
      <span className="relative">Free</span>
    </span>
  );
}
