import * as React from "react";
import { renderGenuineComponent } from "./LiveComponentRegistry";
import type { ComponentFile } from "../../lib/registry";
import { getComponentBySlug } from "../../lib/registry";
import { getCachedComponent, cacheComponent } from "../../lib/cache/componentCache";
import { LazyVideo } from "./LazyVideo";

const DynamicComponentRunner = React.lazy(() =>
  import("./DynamicComponentRunner").then((m) => ({ default: m.DynamicComponentRunner }))
);

// In-memory L1 cache for instant synchronous resolution across previews
const fileCache = new Map<string, ComponentFile[]>();
const videoCache = new Map<string, string>();

class CardErrorBoundary extends React.Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully catch any component preview errors to protect catalog rendering
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

// Clean, invisible placeholder while loading (never show dummy card or component name)
const emptyFallback = (
  <div
    aria-hidden="true"
    tabIndex={-1}
    className="w-full h-full bg-transparent pointer-events-none select-none"
  />
);

export const ComponentCardPreview = React.memo(function ComponentCardPreview({
  slug,
  files,
  interactive = true,
}: {
  slug: string;
  files?: ComponentFile[];
  interactive?: boolean;
}) {
  const normSlug = (slug || "").toLowerCase().replace(/_/g, "-");
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    if (inView) return;
    const el = containerRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView]);

  // 1. Check genuine hardcoded component first (0ms latency, pre-compiled)
  let genuine: React.ReactNode = null;
  if (inView) {
    try {
      genuine = renderGenuineComponent(normSlug, false);
    } catch {
      genuine = null;
    }
  }

  // 2. Synchronous L1 memory check
  const [asyncFiles, setAsyncFiles] = React.useState<ComponentFile[] | null>(() => {
    if (files && files.length > 0) return files;
    return fileCache.get(normSlug) || null;
  });
  const [videoUrl, setVideoUrl] = React.useState<string | null>(() => videoCache.get(normSlug) || null);

  React.useEffect(() => {
    if (!inView || genuine) return;

    // If valid files are passed as props, populate caches immediately
    if (files && files.length > 0 && files.some((f) => f.content && f.content.trim().length > 30)) {
      setAsyncFiles(files);
      fileCache.set(normSlug, files);
      return;
    }

    // Check memory cache
    const cached = fileCache.get(normSlug);
    if (cached) {
      setAsyncFiles(cached);
      return;
    }
    const cachedVid = videoCache.get(normSlug);
    if (cachedVid) {
      setVideoUrl(cachedVid);
      return;
    }

    let isCurrent = true;

    // Check persistent browser storage (IndexedDB L2 cache)
    getCachedComponent(normSlug).then((persistent) => {
      if (!isCurrent) return;
      if (persistent?.video_url) {
        videoCache.set(normSlug, persistent.video_url);
        setVideoUrl(persistent.video_url);
      }
      if (persistent?.files && persistent.files.length > 0) {
        fileCache.set(normSlug, persistent.files);
        setAsyncFiles(persistent.files);
        return;
      }

      // If not in cache, query registry / Supabase and save to browser cache for next time
      getComponentBySlug(normSlug).then((comp) => {
        if (!isCurrent || !comp) return;
        if (comp.video_url) {
          videoCache.set(normSlug, comp.video_url);
          setVideoUrl(comp.video_url);
        }
        if (comp.files && comp.files.length > 0) {
          fileCache.set(normSlug, comp.files);
          setAsyncFiles(comp.files);
          void cacheComponent(comp);
        }
      });
    });

    return () => {
      isCurrent = false;
    };
  }, [inView, normSlug, files, genuine]);

  if (!inView) {
    return <div ref={containerRef} className="w-full h-full bg-transparent" />;
  }

  const isTall =
    normSlug.includes("ticket") ||
    normSlug.includes("confirmation") ||
    normSlug.includes("kanban") ||
    normSlug.includes("timeline") ||
    normSlug.includes("calendar");
  const scaleClass = !interactive
    ? isTall
      ? "scale-[0.34]"
      : "scale-[0.42]"
    : isTall
    ? "scale-[0.46]"
    : "scale-[0.6]";

  const previewWrapperProps: any = interactive
    ? {
        "data-popup-root": "",
        "data-interactive-preview": "true",
        className: `relative w-full h-full flex items-center justify-center pointer-events-auto overflow-hidden ${scaleClass} origin-center will-change-transform`,
      }
    : {
        "data-popup-root": "",
        "aria-hidden": "true",
        tabIndex: -1,
        inert: true,
        className: `relative flex items-center justify-center pointer-events-none select-none ${scaleClass} origin-center will-change-transform`,
        style: {
          pointerEvents: "none",
          userSelect: "none",
          minWidth: "220%",
          minHeight: "220%",
        },
      };

  // Render pre-compiled genuine component if available
  if (genuine) {
    return (
      <CardErrorBoundary fallback={emptyFallback}>
        <div {...previewWrapperProps}>
          {genuine}
        </div>
      </CardErrorBoundary>
    );
  }

  // Dynamic sandbox runner for custom/database components
  const activeFiles = files && files.length > 0 ? files : asyncFiles;
  if (activeFiles && activeFiles.length > 0 && activeFiles.some((f) => f.content && f.content.trim().length > 30)) {
    return (
      <CardErrorBoundary fallback={emptyFallback}>
        <div {...previewWrapperProps}>
          <React.Suspense fallback={emptyFallback}>
            <DynamicComponentRunner files={activeFiles} fallbackComponent={emptyFallback} />
          </React.Suspense>
        </div>
      </CardErrorBoundary>
    );
  }

  // Render video preview if this is a video / prompt-only template (e.g. MotionSites 3D hero sections)
  if (videoUrl && (!activeFiles || activeFiles.length === 0)) {
    return (
      <div className="w-full h-full overflow-hidden bg-black flex items-center justify-center pointer-events-none select-none">
        <LazyVideo
          src={videoUrl}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  // Until loaded, render clean empty container (never dummy title card)
  return emptyFallback;
});
