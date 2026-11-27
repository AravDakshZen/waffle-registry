import { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate, Link } from "react-router";
import {
  ArrowLeft,
  ChevronDown,
  Monitor,
  Tablet,
  Play,
  Code2,
  X,
  Check,
  Copy,
} from "lucide-react";
import { useSeo } from "../../lib/useSeo";
import { cn } from "../../lib/utils";
import { getDashboards, type DashboardRecord } from "../../lib/dashboardsService";
import defaultDashboardsData from "../../data/dashboardsData.json";
import { DynamicComponentRunner } from "./DynamicComponentRunner";
import { ProUpgradeModal } from "./ProUpgradeModal";
import { ProFreeBadge } from "./ProFreeBadge";
import { useAuth } from "../../features/auth/AuthProvider";

interface DashboardFullscreenDockViewerProps {
  initialSlug?: string;
  onClose?: () => void;
}

export function DashboardFullscreenDockViewer({
  initialSlug,
  onClose,
}: DashboardFullscreenDockViewerProps) {
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();

  const [dashboardsList, setDashboardsList] = useState<DashboardRecord[]>(() => {
    return defaultDashboardsData as DashboardRecord[];
  });

  const [activeSlug, setActiveSlug] = useState<string>(() => {
    const s = (initialSlug || "").trim().toLowerCase();
    if (s && (defaultDashboardsData as DashboardRecord[]).some((d) => d.slug.toLowerCase() === s)) {
      return s;
    }
    return defaultDashboardsData[0]?.slug || "web3bento";
  });

  const activeDashboard = useMemo(() => {
    return (
      dashboardsList.find((d) => d.slug.toLowerCase() === activeSlug.toLowerCase()) ||
      dashboardsList[0] ||
      (defaultDashboardsData[0] as DashboardRecord)
    );
  }, [dashboardsList, activeSlug]);

  const [viewport, setViewport] = useState<"desktop" | "tablet">("desktop");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [playKey, setPlayKey] = useState(0);
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [showProModal, setShowProModal] = useState(false);
  const [activeFileTab, setActiveFileTab] = useState<string>("components.tsx");
  const [copiedCode, setCopiedCode] = useState(false);
  const [playPulse, setPlayPulse] = useState(false);

  const switcherRef = useRef<HTMLDivElement>(null);

  useSeo({
    title: `${activeDashboard?.title || "Dashboard"} · Live Preview · Waffle`,
    description: activeDashboard?.description || "Interactive full-screen dashboard preview built with React and Tailwind CSS.",
    canonical: `/dashboards/${activeDashboard?.slug || ""}`,
  });

  useEffect(() => {
    let mounted = true;
    getDashboards().then((list) => {
      if (mounted && list && list.length > 0) {
        setDashboardsList(list);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (initialSlug && dashboardsList.some((d) => d.slug.toLowerCase() === initialSlug.toLowerCase())) {
      setActiveSlug(initialSlug.toLowerCase());
    }
  }, [initialSlug, dashboardsList]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) {
        setIsSwitcherOpen(false);
      }
    }
    if (isSwitcherOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isSwitcherOpen]);

  useEffect(() => {
    function handleFullscreenChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const handleSelectDashboard = (slug: string) => {
    setActiveSlug(slug);
    setIsSwitcherOpen(false);
    window.history.replaceState(null, "", `/dashboards/${slug}`);
  };

  const handleBack = () => {
    if (onClose) {
      onClose();
    } else if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/dashboards");
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
        setIsFullscreen(false);
      }
    }
  };

  const handlePlay = () => {
    setPlayPulse(true);
    setPlayKey((k) => k + 1);
    setTimeout(() => setPlayPulse(false), 500);
  };

  const isUserPro = Boolean(isAdmin || (user as any)?.is_pro);

  const handleOpenCode = () => {
    if (activeDashboard?.is_pro && !isUserPro) {
      setShowProModal(true);
    } else {
      setShowCodeModal(true);
    }
  };

  const parsedBundle = useMemo(() => {
    try {
      const parsed = JSON.parse(activeDashboard?.code || "");
      if (Array.isArray(parsed.files) && parsed.files.length > 0) {
        return parsed.files.map((f: any) => ({
          name: f.name || f.path || "index.tsx",
          path: f.path || f.name,
          content: f.content || "",
          language: f.language || "typescript",
        }));
      }
    } catch {}
    return [
      {
        name: "components.tsx",
        content: activeDashboard?.code || "",
        language: "typescript",
      },
    ];
  }, [activeDashboard?.code]);

  useEffect(() => {
    if (parsedBundle.length > 0 && !parsedBundle.some((f: any) => f.name === activeFileTab)) {
      setActiveFileTab(parsedBundle[0].name);
    }
  }, [parsedBundle, activeFileTab]);

  const currentTabCode = useMemo(() => {
    const file = parsedBundle.find((f: any) => f.name === activeFileTab);
    return file ? file.content : activeDashboard?.code || "";
  }, [parsedBundle, activeFileTab, activeDashboard?.code]);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(currentTabCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {}
  };

  const contextualPopups = useMemo(() => {
    if (activeDashboard?.slug === "web3bento") {
      return [
        {
          id: "w1",
          title: "Cap × Turnover",
          text: "Cap × the listing's turnover. Click to sort, drag to reorder columns.",
          position: "top-[18%] left-[22%]",
        },
        {
          id: "w2",
          title: "Live Mempool Stream",
          text: "Real-time websocket listener active on Ethereum & Solana blocks.",
          position: "top-[28%] right-[15%]",
        },
        {
          id: "w3",
          title: "EIP-1559 Gas",
          text: "Base fee 14 Gwei · Priority tip 1.2 Gwei · Fast confirmation < 12s.",
          position: "bottom-[22%] left-[16%]",
        },
      ];
    }
    if (activeDashboard?.slug === "analytics-bento") {
      return [
        {
          id: "a1",
          title: "Conversion Funnel",
          text: "Checkout conversion at 4.82% (+1.2% over prior 7-day period).",
          position: "top-[18%] left-[24%]",
        },
        {
          id: "a2",
          title: "Active Sessions",
          text: "1,429 concurrent users engaged across US, EU & APAC nodes.",
          position: "top-[32%] right-[18%]",
        },
        {
          id: "a3",
          title: "Cohort Retention",
          text: "Week 4 stickiness index at 48.6% with 99.8% event delivery.",
          position: "bottom-[22%] right-[22%]",
        },
      ];
    }
    return [
      {
        id: "f1",
        title: "Auto-Reconciliation",
        text: "99.4% transaction matching accuracy across connected bank feeds.",
        position: "top-[18%] left-[20%]",
      },
      {
        id: "f2",
        title: "Cashflow Forecast",
        text: "+$42,800 net inflow expected over the next 30 billing cycles.",
        position: "top-[35%] right-[20%]",
      },
      {
        id: "f3",
        title: "Compute Burn Rate",
        text: "Cloud infrastructure & AI API compute accounts for 34% of monthly burn.",
        position: "bottom-[22%] left-[18%]",
      },
    ];
  }, [activeDashboard?.slug]);

  return (
    <div className="fixed inset-0 z-50 w-screen h-screen overflow-hidden bg-[#070709] bg-[radial-gradient(#1f1f2e_1px,transparent_1px)] [background-size:24px_24px] text-white flex flex-col justify-center items-center select-none font-sans">
      {/* Immersive Dashboard Canvas */}
      <div
        className={cn(
          "relative flex flex-col items-center justify-start transition-all duration-300",
          viewport === "desktop" && "w-full h-full",
          viewport === "tablet" &&
            "w-[768px] max-w-[95vw] h-[calc(100vh-100px)] my-auto rounded-2xl border border-white/15 bg-[#0a0a0d] shadow-[0_25px_70px_rgba(0,0,0,0.95)] overflow-hidden"
        )}
      >
        <div className="w-full h-full overflow-y-auto faint-scroll relative">
          <DynamicComponentRunner
            key={`${activeDashboard?.slug}-${playKey}`}
            files={parsedBundle}
            fallbackComponent={
              <div className="relative w-full h-full min-h-[500px] flex items-center justify-center bg-black/40 p-6">
                <img
                  src={activeDashboard?.image_url}
                  alt={activeDashboard?.title}
                  className="max-h-[85vh] w-auto rounded-xl object-contain shadow-2xl"
                />
              </div>
            }
          />

          {/* Contextual Floating Popups */}
        </div>
      </div>

      {/* Floating Bottom Dock (Reference 2) */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/15 bg-[#0d0d12]/90 px-3 sm:px-4 py-2 text-xs text-white shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-2xl select-none transition-all">
        {/* Back Button */}
        <button
          type="button"
          onClick={handleBack}
          className="flex h-7 w-7 items-center justify-center rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          title="Back to dashboards"
          aria-label="Back"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        {/* Dashboard Title & Dropdown Switcher */}
        <div ref={switcherRef} className="relative">
          <button
            type="button"
            onClick={() => setIsSwitcherOpen(!isSwitcherOpen)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Switch Dashboard"
          >
            <span className="text-[13px] tracking-tight">{activeDashboard?.title || "Web3Bento"}</span>
            <ChevronDown
              className={`h-3 w-3 text-white/60 transition-transform duration-200 ${
                isSwitcherOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Switcher Dropdown Popover */}
          {isSwitcherOpen && (
            <div className="absolute bottom-full left-0 mb-3 w-72 rounded-2xl border border-white/15 bg-[#0e0e14]/95 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.9)] backdrop-blur-2xl z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-3 py-1.5 text-[10px] font-semibold tracking-wider uppercase text-white/40">
                Switch Dashboard
              </div>
              <div className="space-y-1">
                {dashboardsList.map((dash) => {
                  const isCurrent = dash.slug.toLowerCase() === activeDashboard?.slug.toLowerCase();
                  return (
                    <button
                      key={dash.slug}
                      type="button"
                      onClick={() => handleSelectDashboard(dash.slug)}
                      className={`flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors cursor-pointer ${
                        isCurrent
                          ? "bg-white/15 text-white shadow-sm"
                          : "text-white/70 hover:bg-white/[0.08] hover:text-white"
                      }`}
                    >
                      <img
                        src={dash.image_url}
                        alt={dash.title}
                        className="h-10 w-14 rounded-lg object-cover border border-white/10 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-semibold truncate text-white">{dash.title}</span>
                          <ProFreeBadge isPro={dash.is_pro} />
                        </div>
                        <p className="text-[10px] text-white/50 truncate">{dash.category || "Dashboard"}</p>
                      </div>
                      {isCurrent && <Check className="h-4 w-4 text-emerald-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Divider */}
        <div className="h-4 w-px bg-white/20 mx-0.5" />

        {/* Viewport Switcher */}
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => setViewport("desktop")}
            className={`flex h-7 w-7 items-center justify-center rounded-full transition-all cursor-pointer ${
              viewport === "desktop"
                ? "bg-white/20 text-white shadow-inner font-bold"
                : "text-white/50 hover:text-white hover:bg-white/10"
            }`}
            title="Desktop view (100%)"
            aria-label="Desktop view"
          >
            <Monitor className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setViewport("tablet")}
            className={`flex h-7 w-7 items-center justify-center rounded-full transition-all cursor-pointer ${
              viewport === "tablet"
                ? "bg-white/20 text-white shadow-inner font-bold"
                : "text-white/50 hover:text-white hover:bg-white/10"
            }`}
            title="Tablet view (768px)"
            aria-label="Tablet view"
          >
            <Tablet className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Screen Fullscreen Toggle */}
        <button
          type="button"
          onClick={toggleFullscreen}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
            isFullscreen ? "bg-white/20 text-white" : "text-white/80 hover:text-white hover:bg-white/10"
          }`}
          title="Toggle Fullscreen"
        >
          <Monitor className="h-3.5 w-3.5 text-white/70" />
          <span className="text-[12px] font-medium">Screen</span>
        </button>

        {/* Play Interactive Reload */}
        <button
          type="button"
          onClick={handlePlay}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer ${
            playPulse ? "text-emerald-400 bg-emerald-500/20" : ""
          }`}
          title="Replay entrance animations"
        >
          <Play className="h-3 w-3 fill-current" />
          <span className="text-[12px] font-medium">Play</span>
        </button>

        {/* Code Button */}
        <button
          type="button"
          onClick={handleOpenCode}
          className="flex h-7 w-7 items-center justify-center rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          title="View React / TSX source code"
          aria-label="View code"
        >
          <Code2 className="h-3.5 w-3.5" />
        </button>

        {/* Divider */}
        <div className="h-4 w-px bg-white/20 mx-0.5" />

        {/* Get All Access Button */}
        <Link
          to="/pricing"
          className="flex items-center rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-black transition-all hover:bg-neutral-200 active:scale-95 shadow-md shrink-0 cursor-pointer"
        >
          Get all access
        </Link>
      </div>

      {/* Code Viewer Modal */}
      {showCodeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
            onClick={() => setShowCodeModal(false)}
            aria-hidden="true"
          />

          <div
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-4xl max-h-[88vh] rounded-2xl border border-white/15 bg-[#0e0e14] text-white shadow-[0_24px_70px_rgba(0,0,0,0.95)] flex flex-col overflow-hidden z-10 animate-in zoom-in-95 duration-200"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 bg-[#14141d]">
              <div className="flex items-center gap-3">
                <span className="font-semibold text-white text-sm">{activeDashboard?.title}</span>
                <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] font-mono text-white/70">
                  {parsedBundle.length} files
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 px-3 py-1.5 text-xs font-medium text-white transition-colors cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setShowCodeModal(false)}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  aria-label="Close code dialog"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* File Tabs */}
            <div className="flex items-center gap-1 border-b border-white/10 bg-[#0b0b10] px-4 py-2 overflow-x-auto faint-scroll">
              {parsedBundle.map((file: any) => (
                <button
                  key={file.name}
                  type="button"
                  onClick={() => setActiveFileTab(file.name)}
                  className={`rounded-lg px-3 py-1 text-xs font-mono transition-colors cursor-pointer ${
                    activeFileTab === file.name
                      ? "bg-white/15 text-white font-semibold"
                      : "text-white/50 hover:text-white/80 hover:bg-white/[0.05]"
                  }`}
                >
                  {file.name}
                </button>
              ))}
            </div>

            {/* Code Body */}
            <div className="flex-1 overflow-auto faint-scroll p-4 bg-[#08080c] font-mono text-xs text-white/90 leading-relaxed max-h-[55vh]">
              <pre className="whitespace-pre">
                <code>{currentTabCode}</code>
              </pre>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-white/10 bg-[#0e0e14] px-6 py-3 text-xs text-white/60">
              <div className="flex items-center gap-2">
                <span className="text-white/40">Dependencies:</span>
                <span className="font-mono text-white/70">lucide-react, framer-motion, clsx, tailwind-merge</span>
              </div>
              <button
                type="button"
                onClick={() => setShowCodeModal(false)}
                className="rounded-full bg-white/10 px-4 py-1 text-xs font-medium text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pro Access Modal */}
      <ProUpgradeModal
        isOpen={showProModal}
        onClose={() => setShowProModal(false)}
        componentTitle={activeDashboard?.title}
        price_inr={499}
      />
    </div>
  );
}
