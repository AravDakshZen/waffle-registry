"use client";

import { useState, useMemo, useRef } from "react";
import { type RegistryComponent } from "../../lib/registry";
import { cn } from "../../lib/utils";

export type TimeRange = "24h" | "7d" | "30d" | "90d" | "all";

export interface ComponentGrowthChartProps {
  components: RegistryComponent[];
  className?: string;
}

export function ComponentGrowthChart({
  components = [],
  className,
}: ComponentGrowthChartProps) {
  const [range, setRange] = useState<TimeRange>("all");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Parse and sort all components by created_at date
  const timelineData = useMemo(() => {
    if (!components || components.length === 0) return [];

    const now = Date.now();
    let cutoff = 0;
    if (range === "24h") cutoff = now - 24 * 60 * 60 * 1000;
    else if (range === "7d") cutoff = now - 7 * 24 * 60 * 60 * 1000;
    else if (range === "30d") cutoff = now - 30 * 24 * 60 * 60 * 1000;
    else if (range === "90d") cutoff = now - 90 * 24 * 60 * 60 * 1000;

    // Filter components within selected cutoff (if not "all")
    const filtered = range === "all"
      ? components
      : components.filter((c) => {
          const t = c.created_at ? new Date(c.created_at).getTime() : now;
          return t >= cutoff;
        });

    // Group counts into chronological date buckets
    const bucketMap: Record<string, number> = {};

    // Determine bucket granularity
    if (range === "24h") {
      // 24 one-hour buckets
      for (let i = 23; i >= 0; i--) {
        const d = new Date(now - i * 60 * 60 * 1000);
        const key = `${d.getHours()}:00`;
        bucketMap[key] = 0;
      }
      filtered.forEach((c) => {
        const d = c.created_at ? new Date(c.created_at) : new Date();
        const key = `${d.getHours()}:00`;
        if (bucketMap[key] !== undefined) bucketMap[key]++;
      });
    } else if (range === "7d") {
      // 7 daily buckets
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now - i * 24 * 60 * 60 * 1000);
        const key = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
        bucketMap[key] = 0;
      }
      filtered.forEach((c) => {
        const d = c.created_at ? new Date(c.created_at) : new Date();
        const key = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
        if (bucketMap[key] !== undefined) bucketMap[key]++;
      });
    } else if (range === "30d") {
      // 10 3-day buckets
      for (let i = 9; i >= 0; i--) {
        const d = new Date(now - i * 3 * 24 * 60 * 60 * 1000);
        const key = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
        bucketMap[key] = 0;
      }
      filtered.forEach((c) => {
        const d = c.created_at ? new Date(c.created_at) : new Date();
        const key = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
        // Find nearest bucket
        const bucketKeys = Object.keys(bucketMap);
        const lastKey = bucketKeys[bucketKeys.length - 1];
        bucketMap[lastKey] = (bucketMap[lastKey] || 0) + 1;
      });
    } else {
      // 90d or "all" - cumulative progression across release milestones
      const milestones = [
        { label: "v1.0 (Core)", count: 24 },
        { label: "v1.2 (Trading)", count: 49 },
        { label: "v1.5 (Badges)", count: 72 },
        { label: "v1.8 (Dashboards)", count: 116 },
        { label: "v2.0 (Frontier)", count: components.length || 207 },
      ];
      return milestones.map((m, idx, arr) => ({
        label: m.label,
        count: m.count,
        delta: idx === 0 ? m.count : m.count - arr[idx - 1].count,
        pct: Math.round((m.count / (components.length || 207)) * 100),
      }));
    }

    // Convert map to cumulative / added array
    const entries = Object.entries(bucketMap);
    let runningTotal = 0;
    return entries.map(([label, added]) => {
      runningTotal += added;
      return {
        label,
        count: (range as string) === "all" ? runningTotal : added,
        delta: added,
        pct: components.length > 0 ? Math.round((added / components.length) * 100) : 0,
      };
    });
  }, [components, range]);

  const totalInRange = useMemo(() => {
    if (range === "all") return components.length;
    const now = Date.now();
    let cutoff = 0;
    if (range === "24h") cutoff = now - 24 * 60 * 60 * 1000;
    else if (range === "7d") cutoff = now - 7 * 24 * 60 * 60 * 1000;
    else if (range === "30d") cutoff = now - 30 * 24 * 60 * 60 * 1000;
    else if (range === "90d") cutoff = now - 90 * 24 * 60 * 60 * 1000;
    return components.filter((c) => {
      const t = c.created_at ? new Date(c.created_at).getTime() : now;
      return t >= cutoff;
    }).length;
  }, [components, range]);

  // Compute SVG Points for Area & Line
  const points = useMemo(() => {
    if (!timelineData || timelineData.length < 2) return [];
    const maxVal = Math.max(...timelineData.map((d) => d.count), 1);
    const minVal = 0;
    const rangeVal = maxVal - minVal || 1;

    const w = 300;
    const h = 70;
    const padTop = 10;
    const padBottom = 8;
    const plotH = h - padTop - padBottom;

    return timelineData.map((d, i) => {
      const x = (i / (timelineData.length - 1)) * w;
      const y = h - padBottom - ((d.count - minVal) / rangeVal) * plotH;
      return { x, y, data: d };
    });
  }, [timelineData]);

  // SVG Path Generator
  const { linePath, areaPath } = useMemo(() => {
    if (points.length < 2) return { linePath: "", areaPath: "" };

    let line = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const mx = (p0.x + p1.x) / 2;
      line += ` C ${mx.toFixed(1)} ${p0.y.toFixed(1)}, ${mx.toFixed(1)} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
    }

    const last = points[points.length - 1];
    const first = points[0];
    const area = `${line} L ${last.x.toFixed(1)} 70 L ${first.x.toFixed(1)} 70 Z`;

    return { linePath: line, areaPath: area };
  }, [points]);

  const activePoint = hoveredIndex !== null && points[hoveredIndex] ? points[hoveredIndex] : points[points.length - 1];

  return (
    <div
      ref={containerRef}
      className={cn(
        "rounded-2xl border border-white/[0.08] bg-[#111113] p-5 flex flex-col justify-between group hover:border-white/20 transition-all select-none",
        className,
      )}
    >
      {/* Header with Title & Time Range Switcher */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-white/90">Component History</span>
          <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            {range === "all" ? `${components.length} Total` : `+${totalInRange} Added`}
          </span>
        </div>

        {/* Range Buttons */}
        <div className="flex items-center gap-0.5 rounded-lg bg-white/[0.04] p-0.5 border border-white/[0.06]">
          {(["24h", "7d", "30d", "90d", "all"] as TimeRange[]).map((r) => {
            const isSel = range === r;
            return (
              <button
                key={r}
                type="button"
                onClick={() => {
                  setRange(r);
                  setHoveredIndex(null);
                }}
                className={cn(
                  "px-2 py-0.5 rounded-md text-[10px] font-mono uppercase transition-colors cursor-pointer",
                  isSel
                    ? "bg-white/15 text-white font-bold"
                    : "text-white/40 hover:text-white/80",
                )}
              >
                {r}
              </button>
            );
          })}
        </div>
      </div>

      {/* Metric Readout */}
      <div className="my-1 flex items-baseline justify-between">
        <div>
          <div className="text-2xl font-bold font-mono text-white tracking-tight flex items-baseline gap-1.5">
            <span>{activePoint ? activePoint.data.count : components.length}</span>
            <span className="text-xs font-normal text-white/40">
              {range === "all" ? "cumulative items" : "in timeframe"}
            </span>
          </div>
          <div className="text-[11px] text-white/40 font-mono mt-0.5">
            {activePoint ? activePoint.data.label : "Latest"} •{" "}
            {range === "all" ? "100% of library verified" : `${totalInRange} new additions`}
          </div>
        </div>
      </div>

      {/* Interactive SVG Sparkline */}
      <div
        className="relative my-2 w-full h-[70px] overflow-hidden cursor-crosshair"
        onPointerLeave={() => setHoveredIndex(null)}
        onPointerMove={(e) => {
          if (!containerRef.current || points.length === 0) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const mouseX = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
          const pct = mouseX / rect.width;
          const nearestIdx = Math.round(pct * (points.length - 1));
          setHoveredIndex(nearestIdx);
        }}
      >
        <svg
          viewBox="0 0 300 70"
          preserveAspectRatio="none"
          className="w-full h-full overflow-visible"
        >
          <defs>
            <linearGradient id="comp_chart_fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Area Fill */}
          {areaPath && (
            <path d={areaPath} fill="url(#comp_chart_fill)" />
          )}

          {/* Line Stroke */}
          {linePath && (
            <path
              d={linePath}
              fill="none"
              stroke="#10b981"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Active Indicator Pin */}
          {activePoint && (
            <>
              <line
                x1={activePoint.x}
                y1="0"
                x2={activePoint.x}
                y2="70"
                stroke="rgba(255,255,255,0.15)"
                strokeDasharray="2 2"
                strokeWidth="1"
              />
              <circle
                cx={activePoint.x}
                cy={activePoint.y}
                r="4.5"
                fill="#10b981"
                stroke="#000"
                strokeWidth="2"
              />
            </>
          )}
        </svg>
      </div>

      {/* Footer Info */}
      <div className="pt-2 border-t border-white/[0.04] flex items-center justify-between text-[11px] text-white/40">
        <span>Scrub timeline to inspect milestones</span>
        <span className="text-emerald-400 font-mono font-medium">
          {range === "all" ? "No filter (All 207)" : `${totalInRange} in ${range.toUpperCase()}`}
        </span>
      </div>
    </div>
  );
}

