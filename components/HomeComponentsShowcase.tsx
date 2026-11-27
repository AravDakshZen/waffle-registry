import { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { ComponentCardPreview } from "./ComponentCardPreview";
import { getComponentSource } from "../../lib/sourceAttribution";

interface ComponentShowcaseItem {
  id: string;
  slug: string;
  title: string;
}

const FEATURED_COMPONENTS: ComponentShowcaseItem[] = [
  { id: "market-heatmap", slug: "market-heatmap", title: "Market Heatmap" },
  { id: "candlestick", slug: "candlestick", title: "Candlestick Chart" },
  { id: "order-book", slug: "order-book", title: "Order Book" },
  { id: "payment-card", slug: "payment-card", title: "Payment Card" },
  { id: "holdings-table", slug: "holdings-table", title: "Holdings Table" },
  { id: "order-ticket", slug: "order-ticket", title: "Order Ticket" },
  { id: "depth-chart", slug: "depth-chart", title: "Depth Chart" },
  { id: "swap-ticket", slug: "swap-ticket", title: "Swap Ticket" },
  { id: "analyst-radar", slug: "analyst-radar", title: "Analyst Radar" },
  { id: "radial-gauge", slug: "radial-gauge", title: "Radial Gauge" },
  { id: "dotted-area-chart", slug: "dotted-area-chart", title: "Dotted Area Chart" },
  { id: "returns-calendar", slug: "returns-calendar", title: "Returns Calendar" },
];

function ComponentCard({ item }: { item: ComponentShowcaseItem }) {
  return (
    <div className="group/tile relative shrink-0 overflow-hidden rounded-2xl bg-[#08080a] light:bg-[var(--surface)] light:shadow-[0_12px_32px_-14px_rgba(0,0,0,calc(0.35*var(--shadow-k,1)))] h-[240px] w-[340px] sm:h-[280px] sm:w-[420px] border border-foreground/[0.08] hover:border-foreground/25 transition-all duration-300 shadow-xl">
      {/* Real Live Interactive Component Viewport */}
      <div className="absolute inset-0 bg-[#09090d] flex items-center justify-center p-3 pb-14 overflow-hidden">
        <ComponentCardPreview slug={item.slug} interactive={true} />
      </div>

      {/* Bottom Action Bar */}
      <div className="absolute inset-x-0 bottom-0 z-20 pointer-events-none">
        <Link
          aria-label={item.title}
          className="pointer-events-auto flex items-center justify-between bg-gradient-to-t from-black/95 via-black/75 to-transparent px-4 pb-3.5 pt-8"
          to={`/components/${item.slug}`}
        >
          <div className="min-w-0 pr-2">
            <span className="block text-[14px] font-semibold text-white/95 truncate">{item.title}</span>
            {(() => {
              const source = getComponentSource(item.slug);
              return (
                <span className="inline-flex items-center gap-0.5 text-[11px] text-white/50 group-hover/tile:text-white/80 transition-colors">
                  <span>From {source.siteName}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              );
            })()}
          </div>
          <span className="flex items-center gap-1 text-[12px] font-medium text-white/70 group-hover/tile:text-white shrink-0">
            <span>Open preview</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </Link>
      </div>
    </div>
  );
}

export function HomeComponentsShowcase() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="t-ticker-mask relative w-full overflow-hidden select-none"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, rgb(0, 0, 0) 6%, rgb(0, 0, 0) 94%, transparent)",
      }}
    >
      <div
        className="flex w-max gap-5 t-ticker-tape"
        style={{
          animationDuration: "55s",
          animationPlayState: isPaused ? "paused" : "running",
        }}
      >
        {FEATURED_COMPONENTS.map((comp) => (
          <ComponentCard key={comp.id} item={comp} />
        ))}
        {/* Seamless Infinite Loop Duplicate */}
        {FEATURED_COMPONENTS.map((comp) => (
          <ComponentCard key={`loop-${comp.id}`} item={comp} />
        ))}
      </div>
    </div>
  );
}
