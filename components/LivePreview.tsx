import { useState, useEffect } from "react";
import { RotateCw, Maximize2, Minimize2, Lock, Sun, Moon } from "lucide-react";
import type { RegistryComponent, ComponentFile } from "../../lib/registry";
import { renderGenuineComponent } from "./LiveComponentRegistry";
import { DynamicComponentRunner } from "./DynamicComponentRunner";
import { isImageMedia } from "../../lib/sourceAttribution";
import { useCanvasTheme } from "../../lib/theme";

export function LivePreview({
  component,
  filesOverride,
  viewport = "desktop",
  onOpenProModal,
}: {
  component: RegistryComponent;
  filesOverride?: ComponentFile[];
  viewport?: "desktop" | "mobile";
  onOpenProModal?: () => void;
}) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isReloading, setIsReloading] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  // Scoped theme switcher ONLY inside the component preview canvas
  const { isLightMode, toggleCanvasTheme } = useCanvasTheme();

  const slug = component.slug.toLowerCase().replace(/_/g, "-");
  const activeFiles = filesOverride || component.files || [];
  const videoSrc = component.video_url || (component as any).video_preview_url;

  const isHtmlMotionOnly = activeFiles.some(
    (f) =>
      (f.name?.endsWith(".html") || f.content?.includes("<!doctype html")) &&
      !f.content?.includes('data-theme="light"') &&
      !f.content?.includes("html.light")
  );
  const isVideoOnly = Boolean(
    videoSrc && (!activeFiles || activeFiles.length === 0 || component.is_prompt_only)
  );
  const supportsThemeSwitch = !isHtmlMotionOnly && !isVideoOnly;
  const effectiveIsLight = supportsThemeSwitch ? isLightMode : false;

  const handleReload = () => {
    setIsReloading(true);
    setReloadKey((k) => k + 1);
    setTimeout(() => setIsReloading(false), 450);
  };

  return (
    <div
      className={`relative w-full rounded-2xl border transition-all overflow-hidden ${
        effectiveIsLight
          ? "border-black/[0.08] bg-white shadow-sm"
          : "border-white/[0.08] bg-[#0c0c0c]"
      } ${
        isFullscreen ? "fixed inset-4 z-50 shadow-2xl bg-background" : "min-h-[520px]"
      }`}
    >
      {/* Top Left Toolbar controls: only extend/fullscreen, reload, optional canvas theme, and pro badge */}
      <div
        className={`absolute top-4 left-4 z-20 flex items-center gap-1.5 rounded-xl p-1.5 backdrop-blur-md border shadow-lg ${
          effectiveIsLight
            ? "bg-white/85 border-black/10 text-neutral-700"
            : "bg-black/80 border-white/10 text-white/70"
        }`}
      >
        <button
          type="button"
          onClick={() => setIsFullscreen(!isFullscreen)}
          title={isFullscreen ? "Exit Fullscreen" : "Extend / Fullscreen"}
          className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors cursor-pointer ${
            effectiveIsLight ? "hover:text-black hover:bg-black/5" : "hover:text-white hover:bg-white/10"
          }`}
        >
          {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
        </button>

        <button
          type="button"
          onClick={handleReload}
          title="Reload Component & Re-trigger Animations"
          className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors cursor-pointer ${
            effectiveIsLight ? "hover:text-black hover:bg-black/5" : "hover:text-white hover:bg-white/10"
          }`}
        >
          <RotateCw
            className={`h-3.5 w-3.5 transition-transform duration-500 ${
              isReloading ? "animate-spin text-emerald-400" : ""
            }`}
          />
        </button>

        {supportsThemeSwitch && (
          <>
            <span className={`h-3.5 w-px mx-0.5 ${effectiveIsLight ? "bg-black/10" : "bg-white/15"}`} />

            <button
              type="button"
              onClick={toggleCanvasTheme}
              title={effectiveIsLight ? "Switch canvas to dark mode" : "Switch canvas to light mode"}
              aria-label={effectiveIsLight ? "Switch canvas to dark mode" : "Switch canvas to light mode"}
              className={`flex h-7 w-7 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                effectiveIsLight ? "hover:text-black hover:bg-black/5 text-amber-600" : "hover:text-white hover:bg-white/10 text-amber-300"
              }`}
            >
              {effectiveIsLight ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </button>
          </>
        )}

        {/* Pro Lock Badge if Component is Pro */}
        {component.is_pro && (
          <button
            type="button"
            onClick={onOpenProModal}
            title="Pro Component - Click to unlock all features"
            className="flex items-center gap-1.5 rounded-lg bg-foreground/10 border border-foreground/20 px-2 py-1 text-[11px] font-bold font-mono text-foreground hover:bg-foreground/15 transition-colors cursor-pointer shadow-sm ml-1"
          >
            <Lock className="h-3 w-3" />
            <span>PRO</span>
          </button>
        )}
      </div>

      {/* Live Preview canvas adjusting with respect to resolution chosen (Desktop: 100%, Mobile: 390px) */}
      <div
        style={
          effectiveIsLight
            ? ({
                colorScheme: "light",
                "--foreground": "#09090b",
                "--background": "#ffffff",
                "--color-foreground": "#09090b",
                "--color-background": "#ffffff",
                "--color-muted-foreground": "#71717a",
                "--color-border": "rgba(0, 0, 0, 0.1)",
                "--color-card": "#ffffff",
                "--color-card-foreground": "#09090b",
              } as React.CSSProperties)
            : ({
                colorScheme: "dark",
                "--foreground": "#f4f4f5",
                "--background": "#000000",
                "--color-foreground": "#f4f4f5",
                "--color-background": "#000000",
                "--color-muted-foreground": "#a1a1aa",
                "--color-border": "rgba(255, 255, 255, 0.1)",
                "--color-card": "#111113",
                "--color-card-foreground": "#f4f4f5",
              } as React.CSSProperties)
        }
        className={`flex min-h-[520px] w-full items-center justify-center p-6 md:p-12 overflow-auto transition-colors ${
          effectiveIsLight ? "light bg-[#ffffff] text-neutral-900" : "dark bg-[#09090b] text-white"
        }`}
      >
        <div
          key={reloadKey}
          style={{
            width: viewport === "mobile" ? "390px" : "100%",
            maxWidth: "100%",
            transition: "width 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease",
            opacity: isReloading ? 0.6 : 1,
          }}
          className={`flex items-center justify-center min-w-0 transition-opacity duration-200 ${
            viewport === "mobile"
              ? "rounded-[32px] border border-foreground/15 p-4 shadow-2xl bg-background"
              : ""
          }`}
        >
          <ComponentRenderer
            slug={slug}
            isLightMode={effectiveIsLight}
            component={component}
            filesOverride={filesOverride}
          />
        </div>
      </div>
    </div>
  );
}

// Interactive Live Component Renderer
function ComponentRenderer({
  slug,
  isLightMode,
  component,
  filesOverride,
}: {
  slug: string;
  isLightMode: boolean;
  component: RegistryComponent;
  filesOverride?: ComponentFile[];
}) {
  const activeFiles = filesOverride || component.files;

  // 0. High-fidelity Video loop showcase for 3D Hero Sections & Landing Page Templates (MotionSites / Prompts)
  const videoSrc = component.video_url || (component as any).video_preview_url;
  if (videoSrc && (!activeFiles || activeFiles.length === 0 || component.is_prompt_only)) {
    return (
      <div className="relative w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black group/video my-auto">
        {isImageMedia(videoSrc) ? (
          <img
            src={videoSrc}
            alt={component.title}
            className="w-full h-auto max-h-[600px] object-cover"
          />
        ) : (
          <video
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-auto max-h-[600px] object-cover"
          />
        )}
        <div className="absolute bottom-3 right-3 flex items-center gap-2 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15 text-[11px] text-white/90 font-mono shadow-lg">
          <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Interactive 3D Video Showcase</span>
        </div>
      </div>
    );
  }

  const genuine = renderGenuineComponent(slug, isLightMode);

  // If authentic genuine pre-compiled component exists, use genuine directly
  // for authentic appearance, full interactive animations, and silky 60fps fidelity
  if (genuine) {
    return genuine;
  }

  // 1. Dynamic runtime compilation for database components & live overrides
  if (activeFiles && activeFiles.length > 0) {
    const hasSubstantialCode = activeFiles.some(
      (f) => f.content && f.content.trim().length > 30
    );
    if (hasSubstantialCode) {
      return (
        <DynamicComponentRunner
          files={activeFiles}
          isLightMode={isLightMode}
          fallbackComponent={
            genuine ||
            (slug.includes("ticket-confirmation") ? (
              <LiveTicketConfirmationCard isLightMode={isLightMode} />
            ) : undefined)
          }
        />
      );
    }
  }

  // 2. Ticket confirmation card matching Figma 140:219
  if (
    slug === "animatedticketconfirmationcard" ||
    slug === "animated-ticket-confirmation-card" ||
    slug === "ticket-confirmation-card"
  ) {
    return <LiveTicketConfirmationCard isLightMode={isLightMode} />;
  }

  // 3. Built-in component fallback
  if (genuine) {
    return <>{genuine}</>;
  }

  // 4. Meaningful error diagnostic state (Never render fabricated placeholder mockups)
  return (
    <div
      className={`relative w-full max-w-[480px] rounded-2xl border p-6 text-center font-mono text-xs ${
        isLightMode
          ? "border-neutral-200 bg-white text-neutral-800 shadow-lg"
          : "border-white/10 bg-[#121214] text-white/80 shadow-2xl"
      }`}
    >
      <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      </div>
      <h3 className="font-sans font-bold text-sm text-foreground mb-1">{component.title}</h3>
      <p className="text-foreground/50 text-[11px] mb-4">
        No compiled React component found for this slug. Please provide components.tsx and usage.tsx in Admin Studio.
      </p>
      <span className="inline-block rounded-md bg-foreground/5 px-2.5 py-1 text-[10px] text-foreground/60 border border-foreground/10">
        Slug: @{component.slug}
      </span>
    </div>
  );
}

// 1. Live Ticket Confirmation Card (matching Figma 140:219)
function LiveTicketConfirmationCard({ isLightMode }: { isLightMode: boolean }) {
  const [ticketId] = useState("0120034399434");
  const [amount] = useState("$305.50");
  const [date] = useState("19 Jun 2025 • 10:15");
  const [cardHolder] = useState("Liana80 Tudakova");

  return (
    <div
      className={`relative w-full max-w-[380px] rounded-[24px] border transition-all select-none overflow-hidden ${
        isLightMode
          ? "border-neutral-200 bg-white text-neutral-900 shadow-xl"
          : "border-white/10 bg-[#161618] text-white shadow-2xl"
      }`}
    >
      {/* Side cutouts for ticket receipt look */}
      <div className="absolute -left-3.5 top-[270px] h-7 w-7 rounded-full bg-[#09090b] border-r border-white/10" />
      <div className="absolute -right-3.5 top-[270px] h-7 w-7 rounded-full bg-[#09090b] border-l border-white/10" />

      {/* Header with success checkmark */}
      <div className="flex flex-col items-center px-8 pt-8 pb-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.08] text-white ring-8 ring-white/[0.03]">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h2 className="mt-4 text-2xl font-bold tracking-tight">Thank you!</h2>
        <p className="mt-1 text-sm text-neutral-400">Your ticket has been issued successfully</p>
      </div>

      {/* Details Grid */}
      <div className="border-t border-dashed border-white/10 px-8 py-5">
        <div className="flex justify-between items-baseline mb-4">
          <div>
            <div className="text-[11px] font-medium tracking-wider uppercase text-neutral-400">TICKET ID</div>
            <div className="text-sm font-mono font-semibold mt-0.5">{ticketId}</div>
          </div>
          <div className="text-right">
            <div className="text-[11px] font-medium tracking-wider uppercase text-neutral-400">AMOUNT</div>
            <div className="text-lg font-bold text-white mt-0.5">{amount}</div>
          </div>
        </div>

        <div className="mb-4">
          <div className="text-[11px] font-medium tracking-wider uppercase text-neutral-400">DATE & TIME</div>
          <div className="text-sm font-medium mt-0.5">{date}</div>
        </div>

        {/* Card info chip */}
        <div className="flex items-center gap-3 rounded-xl bg-white/[0.04] p-3 border border-white/5">
          <div className="flex -space-x-1.5 shrink-0">
            <div className="h-4 w-4 rounded-full bg-rose-500" />
            <div className="h-4 w-4 rounded-full bg-amber-400 opacity-90" />
          </div>
          <div>
            <div className="text-xs font-medium">{cardHolder}</div>
            <div className="text-[11px] font-mono text-neutral-400">•••• 8237</div>
          </div>
        </div>
      </div>

      {/* Barcode section */}
      <div className="border-t border-dashed border-white/10 px-8 py-5 flex flex-col items-center">
        <div className="flex items-center gap-[2.5px] h-10 w-full justify-center">
          {[2, 1, 3, 1, 1, 4, 1, 2, 1, 3, 1, 2, 4, 1, 1, 2, 1, 3, 1, 2, 1, 3, 2, 1, 4, 1, 2, 1, 3].map(
            (w, i) => (
              <div
                key={i}
                className="bg-white/80 h-full"
                style={{ width: `${w * 2}px` }}
              />
            )
          )}
        </div>
        <div className="text-[10px] font-mono tracking-[0.3em] text-neutral-500 mt-2">
          {ticketId}
        </div>
      </div>
    </div>
  );
}
