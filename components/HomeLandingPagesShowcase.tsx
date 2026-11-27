import { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { LazyVideo } from "./LazyVideo";
import { getLandingPageSource } from "../../lib/sourceAttribution";

interface ShowcaseLandingItem {
  slug: string;
  title: string;
  category: string;
  is_pro: boolean;
  video_url: string;
  image_url: string;
}

const FEATURED_LANDING_PAGES: ShowcaseLandingItem[] = [
  {
    slug: "3d-character-studio",
    title: "3D Character Studio",
    category: "3D Interactive",
    is_pro: false,
    video_url: "https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/3dcha.mp4",
    image_url:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd2ol7oe51mr4n9.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F44eba8ce-fc5f-4fb4-bc19-de013c1d7404.png&w=640&q=85",
  },
  {
    slug: "3d-jack-portfolio-hero",
    title: "Jack Portfolio",
    category: "Portfolio 3D",
    is_pro: true,
    video_url: "https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/uploaded/jackportofplio.mp4",
    image_url:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260715_020402_14047c8b-e116-4ac5-bc7d-1ab18d18a358.png&w=640&q=85",
  },
  {
    slug: "agent-grove",
    title: "Agent Grove",
    category: "AI Operator",
    is_pro: false,
    video_url: "https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/Agent%20Grove.mp4",
    image_url:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260804_141106_c8be3cad-a733-4e6f-825e-c8aba058f74e.png&w=640&q=85",
  },
  {
    slug: "agent-wave",
    title: "Agent Wave",
    category: "Gradient 3D",
    is_pro: true,
    video_url: "https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/darkgradientwhitelineArea.mp4",
    image_url:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260818_075101_ea68beb6-4f5a-4e14-9dd0-6f07c6a8e27c.png&w=640&q=85",
  },
  {
    slug: "ai-runtime",
    title: "AI Runtime",
    category: "SaaS Platform",
    is_pro: false,
    video_url: "https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/circlishdotsArea.mp4",
    image_url:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260812_054351_d1d948b3-b00a-4bf2-b434-55f373010de8.png&w=640&q=85",
  },
  {
    slug: "ai-trip-planner",
    title: "AI Trip Planner",
    category: "Consumer AI",
    is_pro: false,
    video_url: "https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/where%20willArea.mp4",
    image_url:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260724_023100_bb1ae266-812b-4801-9b5a-dbdff483018c.png&w=640&q=85",
  },
  {
    slug: "ai-workflow-agents",
    title: "Workflow Agents",
    category: "Agent System",
    is_pro: true,
    video_url: "https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/a/naturezoompuirple.mp4",
    image_url:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260715_014544_2e2e15ee-0037-456c-b0d1-1c174ef0bc27.png&w=640&q=85",
  },
  {
    slug: "anveril",
    title: "Anveril Computing",
    category: "Hardware / Compute",
    is_pro: false,
    video_url: "https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/designs/Anveril-Future-Computing.mp4",
    image_url:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261005_202402_dcbce315-15da-45e3-9303-d3a409aa34a2.png&w=640&q=85",
  },
];

function LiveLandingCard({ item }: { item: ShowcaseLandingItem }) {
  const [videoLoaded, setVideoLoaded] = useState(false);

  return (
    <div className="group/tile relative shrink-0 overflow-hidden rounded-2xl bg-[#08080a] light:bg-[var(--surface)] light:shadow-[0_12px_32px_-14px_rgba(0,0,0,calc(0.35*var(--shadow-k,1)))] h-[240px] w-[384px] sm:h-[300px] sm:w-[480px] border border-foreground/[0.08] transition-all duration-300 hover:border-foreground/30">
      <div className="pointer-events-auto absolute inset-0 bg-[#0a0a0c]">
        <LazyVideo
          src={item.video_url}
          poster={item.image_url}
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      </div>

      <Link
        aria-label={item.title}
        className="absolute inset-0 z-20 flex flex-col justify-end"
        to={`/landing-pages#${item.slug}`}
      >
        <div className="flex items-center justify-between bg-gradient-to-t from-black/95 via-black/55 to-transparent px-5 pb-4 pt-12">
          <div className="min-w-0 pr-2">
            <div className="flex items-center gap-2">
              <span className="text-[14px] font-semibold text-white/95 truncate">{item.title}</span>
              {item.is_pro ? (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-semibold uppercase tracking-wider text-amber-400 bg-amber-400/15 border border-amber-400/30">
                  Pro
                </span>
              ) : (
                <span className="px-1.5 py-0.5 rounded text-[9px] font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-400/15 border border-emerald-400/30">
                  Free
                </span>
              )}
            </div>
            {(() => {
              const source = getLandingPageSource(item.slug);
              return (
                <span className="inline-flex items-center gap-0.5 text-[11px] text-white/50 group-hover/tile:text-white/80 transition-colors mt-0.5">
                  <span>From {source.siteName}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </span>
              );
            })()}
          </div>
          <span className="flex items-center gap-1 text-[12px] font-medium text-white/70 group-hover/tile:text-white shrink-0">
            <span>Explore</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </Link>
    </div>
  );
}

export function HomeLandingPagesShowcase() {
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
        className="flex w-max gap-5 t-ticker-tape t-ticker-tape--reverse"
        style={{
          animationDuration: "65s",
          animationPlayState: isPaused ? "paused" : "running",
        }}
      >
        {FEATURED_LANDING_PAGES.map((item) => (
          <LiveLandingCard key={item.slug} item={item} />
        ))}
        {/* Seamless Infinite Loop Duplicate */}
        {FEATURED_LANDING_PAGES.map((item) => (
          <LiveLandingCard key={`loop-${item.slug}`} item={item} />
        ))}
      </div>
    </div>
  );
}
