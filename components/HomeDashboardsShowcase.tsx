import { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { getDashboardSource } from "../../lib/sourceAttribution";

interface DashboardShowcaseItem {
  id: string;
  title: string;
  href: string;
  image_url: string;
}

const FEATURED_DASHBOARDS: DashboardShowcaseItem[] = [
  {
    id: "web3bento",
    title: "Web3Bento",
    href: "/dashboards#web3bento",
    image_url: "/assets/dashboards/web3bento.png?v=2",
  },
  {
    id: "analytics-bento",
    title: "Analytics Bento",
    href: "/dashboards#analytics-bento",
    image_url: "/assets/dashboards/analytics-bento.png?v=2",
  },
  {
    id: "finance-bento",
    title: "Finance Bento",
    href: "/dashboards#finance-bento",
    image_url: "/assets/dashboards/finance-bento.png?v=2",
  },
];

function LiveDashboardCard({ item }: { item: DashboardShowcaseItem }) {
  return (
    <div className="group/tile relative shrink-0 overflow-hidden rounded-2xl bg-[#08080a] light:bg-[var(--surface)] light:shadow-[0_12px_32px_-14px_rgba(0,0,0,calc(0.35*var(--shadow-k,1)))] h-[240px] w-[384px] sm:h-[300px] sm:w-[480px] border border-foreground/[0.08] transition-all duration-300 hover:border-foreground/30 shadow-xl">
      <div className="pointer-events-auto absolute inset-0 bg-[#0a0a0c] overflow-hidden">
        <img
          src={item.image_url}
          alt={item.title}
          loading="eager"
          decoding="async"
          onError={(e) => {
            const img = e.currentTarget;
            if (!img.dataset.fallback) {
              img.dataset.fallback = "1";
              img.src = `/assets/dashboards/${item.id}.png`;
            }
          }}
          className="relative z-10 h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/tile:scale-105"
        />
      </div>

      <Link
        aria-label={item.title}
        className="absolute inset-0 z-20 flex flex-col justify-end"
        to={item.href}
      >
        <div className="flex items-center justify-between bg-gradient-to-t from-black/95 via-black/60 to-transparent px-5 pb-4 pt-10">
          <div className="min-w-0 pr-2">
            <span className="block text-[14px] font-semibold text-white/95 truncate">{item.title}</span>
            {(() => {
              const source = getDashboardSource(item.id);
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
        </div>
      </Link>
    </div>
  );
}

export function HomeDashboardsShowcase() {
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
          animationDuration: "60s",
          animationPlayState: isPaused ? "paused" : "running",
        }}
      >
        {FEATURED_DASHBOARDS.map((item) => (
          <LiveDashboardCard key={item.id} item={item} />
        ))}
        {/* Seamless Infinite Loop Duplicate */}
        {FEATURED_DASHBOARDS.map((item) => (
          <LiveDashboardCard key={`loop-${item.id}`} item={item} />
        ))}
      </div>
    </div>
  );
}
