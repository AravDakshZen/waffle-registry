import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import { Check, Copy, RefreshCw, ExternalLink, RotateCcw } from "lucide-react";
import { ComponentCardPreview } from "./ComponentCardPreview";

const DEMO_SLUGS = ["market-heatmap", "order-ticket", "sling-slider"] as const;

function useInViewOnce(ref: React.RefObject<HTMLDivElement | null>) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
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
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

export function EasyToImplementCards() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isVisible = useInViewOnce(containerRef);

  // Card 1: Claude Code terminal typing + sequential line loading
  const [claudeSlug, setClaudeSlug] = useState<(typeof DEMO_SLUGS)[number]>("market-heatmap");
  const [claudeCopied, setClaudeCopied] = useState(false);
  const [claudeTypedCount, setClaudeTypedCount] = useState(0);
  const [claudeLineStep, setClaudeLineStep] = useState(0);
  const [claudeRunId, setClaudeRunId] = useState(0);

  const claudeCmd = `npx shadcn@latest add https://waffleui.tech/r/${claudeSlug}.json`;

  useEffect(() => {
    if (!isVisible) return;
    setClaudeTypedCount(0);
    setClaudeLineStep(0);

    let charIdx = 0;
    let lineTimer1: ReturnType<typeof setTimeout>;
    let lineTimer2: ReturnType<typeof setTimeout>;
    let lineTimer3: ReturnType<typeof setTimeout>;
    let lineTimer4: ReturnType<typeof setTimeout>;

    const typeInterval = setInterval(() => {
      charIdx += 2;
      if (charIdx >= claudeCmd.length) {
        setClaudeTypedCount(claudeCmd.length);
        clearInterval(typeInterval);
        lineTimer1 = setTimeout(() => setClaudeLineStep(1), 220);
        lineTimer2 = setTimeout(() => setClaudeLineStep(2), 620);
        lineTimer3 = setTimeout(() => setClaudeLineStep(3), 1020);
        lineTimer4 = setTimeout(() => setClaudeLineStep(4), 1420);
      } else {
        setClaudeTypedCount(charIdx);
      }
    }, 22);

    return () => {
      clearInterval(typeInterval);
      clearTimeout(lineTimer1);
      clearTimeout(lineTimer2);
      clearTimeout(lineTimer3);
      clearTimeout(lineTimer4);
    };
  }, [isVisible, claudeCmd, claudeRunId]);

  // Card 2: Codex terminal command typing + diff line-by-line load
  const [prState, setPrState] = useState<"idle" | "creating" | "created">("idle");
  const [activeDiffLine, setActiveDiffLine] = useState<number | null>(null);
  const [codexTypedCount, setCodexTypedCount] = useState(0);
  const [codexStep, setCodexStep] = useState(0);
  const [codexRunId, setCodexRunId] = useState(0);

  const codexCmd = 'codex "Add the Market Heatmap"';

  useEffect(() => {
    if (!isVisible) return;
    setCodexTypedCount(0);
    setCodexStep(0);

    let charIdx = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const typeInterval = setInterval(() => {
      charIdx += 1;
      if (charIdx >= codexCmd.length) {
        setCodexTypedCount(codexCmd.length);
        clearInterval(typeInterval);
        timers.push(setTimeout(() => setCodexStep(1), 220));
        timers.push(setTimeout(() => setCodexStep(2), 560));
        timers.push(setTimeout(() => setCodexStep(3), 900));
        timers.push(setTimeout(() => setCodexStep(4), 1180));
        timers.push(setTimeout(() => setCodexStep(5), 1460));
        timers.push(setTimeout(() => setCodexStep(6), 1740));
      } else {
        setCodexTypedCount(charIdx);
      }
    }, 30);

    return () => {
      clearInterval(typeInterval);
      timers.forEach(clearTimeout);
    };
  }, [isVisible, codexRunId]);

  // Card 3: v0 (Vercel) prompt typing + sequential output lines
  const [v0TypedCount, setV0TypedCount] = useState(0);
  const [v0Step, setV0Step] = useState<number>(0);
  const [v0Running, setV0Running] = useState(false);
  const [v0RunId, setV0RunId] = useState(0);

  const v0Cmd = "npx shadcn@latest add https://waffleui.tech/r/market-heatmap.json";

  useEffect(() => {
    if (!isVisible) return;
    setV0TypedCount(0);
    setV0Step(0);
    setV0Running(true);

    let charIdx = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const typeInterval = setInterval(() => {
      charIdx += 2;
      if (charIdx >= v0Cmd.length) {
        setV0TypedCount(v0Cmd.length);
        clearInterval(typeInterval);
        timers.push(setTimeout(() => setV0Step(1), 350));
        timers.push(setTimeout(() => setV0Step(2), 780));
        timers.push(
          setTimeout(() => {
            setV0Step(3);
            setV0Running(false);
          }, 1200)
        );
      } else {
        setV0TypedCount(charIdx);
      }
    }, 20);

    return () => {
      clearInterval(typeInterval);
      timers.forEach(clearTimeout);
    };
  }, [isVisible, v0RunId]);

  // Card 4: Code / Preview
  const [codeTab, setCodeTab] = useState<"code" | "preview">("code");

  // Card 5: One line install terminal typing + sequential steps
  const [installCopied, setInstallCopied] = useState(false);
  const [installTypedCount, setInstallTypedCount] = useState(0);
  const [installStep, setInstallStep] = useState<number>(0);
  const [installRunId, setInstallRunId] = useState(0);

  const installCmd = "npx shadcn@latest add https://waffleui.tech/r/market-heatmap.json";

  useEffect(() => {
    if (!isVisible) return;
    setInstallTypedCount(0);
    setInstallStep(0);

    let charIdx = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const typeInterval = setInterval(() => {
      charIdx += 2;
      if (charIdx >= installCmd.length) {
        setInstallTypedCount(installCmd.length);
        clearInterval(typeInterval);
        timers.push(setTimeout(() => setInstallStep(1), 240));
        timers.push(setTimeout(() => setInstallStep(2), 640));
        timers.push(setTimeout(() => setInstallStep(3), 1040));
      } else {
        setInstallTypedCount(charIdx);
      }
    }, 20);

    return () => {
      clearInterval(typeInterval);
      timers.forEach(clearTimeout);
    };
  }, [isVisible, installRunId]);

  const handleCopyClaude = async () => {
    try {
      await navigator.clipboard.writeText(claudeCmd);
    } catch {}
    setClaudeCopied(true);
    setTimeout(() => setClaudeCopied(false), 1800);
  };

  const handleCreatePr = () => {
    if (prState === "creating") return;
    if (prState === "created") {
      setPrState("idle");
      return;
    }
    setPrState("creating");
    setTimeout(() => setPrState("created"), 700);
  };

  const handleReplayV0 = () => {
    if (v0Running) return;
    setV0RunId((n) => n + 1);
  };

  const handleCopyInstall = async () => {
    try {
      await navigator.clipboard.writeText(installCmd);
    } catch {}
    setInstallCopied(true);
    setInstallRunId((n) => n + 1);
    setTimeout(() => setInstallCopied(false), 2200);
  };

  return (
    <div ref={containerRef} className="flex flex-col gap-6">
      {/* Card 1: Claude Code */}
      <div
        className="relative grid grid-cols-1 overflow-hidden rounded-2xl shadow-[0_-16px_48px_rgba(0,0,0,0.5)] md:sticky md:h-[520px] md:grid-cols-2"
        style={{ background: "rgb(197, 105, 79)", top: "88px" }}
      >
        <div className="flex flex-col justify-center gap-6 p-8 md:p-12">
          <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="h-12 w-12 text-white">
            <path d="M10.9613 2.99805H8.84761L12.7022 12.998H14.8159L10.9613 2.99805ZM4.85457 2.99805L1 12.998H3.15539L3.94365 10.898H7.97626L8.76452 12.998H10.9199L7.06535 2.99805H4.85457ZM4.64091 9.04086L5.95996 5.52648L7.279 9.04086H4.64091Z" />
          </svg>
          <div>
            <span className="block text-[24px] font-medium text-white">Claude Code</span>
            <p className="mt-3 max-w-[36ch] text-[16px] leading-relaxed text-white/80">
              Paste the line in the terminal and the source lands in your repo.
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {DEMO_SLUGS.map((slug) => (
                <button
                  key={slug}
                  type="button"
                  onClick={() => setClaudeSlug(slug)}
                  className={`rounded-full px-3 py-1 text-[11.5px] font-mono transition-colors cursor-pointer ${
                    claudeSlug === slug
                      ? "bg-white text-[#9f4a33] font-semibold shadow-sm"
                      : "bg-black/20 text-white/80 hover:bg-black/30 hover:text-white"
                  }`}
                >
                  {slug}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="relative flex items-center pb-10 md:pb-0">
          <div className="ml-8 mr-4 md:mr-8 w-full rounded-2xl border border-white/15 bg-black/30 px-6 py-5 text-white/85 font-mono text-[12.5px] leading-[1.75] backdrop-blur-sm">
            <div className="flex items-center justify-between text-white/70">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-300/80" />
                <span>$ claude</span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setClaudeRunId((n) => n + 1)}
                  title="Replay terminal animation"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white/75 hover:bg-white/20 hover:text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  onClick={handleCopyClaude}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-sans font-medium text-white hover:bg-white/25 transition-colors cursor-pointer"
                >
                  {claudeCopied ? <Check className="h-3 w-3 text-[#d9f2c8]" /> : <Copy className="h-3 w-3" />}
                  <span>{claudeCopied ? "Copied" : "Copy command"}</span>
                </button>
              </div>
            </div>

            <div className="mt-3 overflow-x-auto whitespace-nowrap border-y border-white/15 py-2.5 text-white/95 min-h-[42px]">
              <span className="text-white/60">❯ </span>
              <span>{claudeCmd.slice(0, claudeTypedCount)}</span>
              <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-white/80" />
            </div>

            <div className="mt-3 space-y-0.5 min-h-[72px]">
              <div
                className={`whitespace-nowrap transition-all duration-300 ${
                  claudeLineStep >= 1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
                }`}
              >
                <span className="text-white/60">{claudeLineStep === 1 ? "⠋" : "✓"}</span> Resolving waffleui.tech registry…
              </div>
              <div
                className={`whitespace-nowrap transition-all duration-300 ${
                  claudeLineStep >= 2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
                }`}
              >
                <span className="text-white/75">✓</span> components/ui/{claudeSlug}.tsx
              </div>
              <div
                className={`whitespace-nowrap text-[#d9f2c8] transition-all duration-300 ${
                  claudeLineStep >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
                }`}
              >
                <span>✓</span> +288 lines, on your tokens
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card 2: Codex */}
      <div
        className="relative grid grid-cols-1 overflow-hidden rounded-2xl shadow-[0_-16px_48px_rgba(0,0,0,0.5)] md:sticky md:h-[520px] md:grid-cols-2"
        style={{
          background:
            "radial-gradient(70% 80% at 15% 10%, rgba(170, 215, 255, 0.85), transparent 60%), linear-gradient(135deg, rgb(91, 157, 255) 0%, rgb(47, 92, 255) 48%, rgb(37, 25, 163) 100%)",
          top: "104px",
        }}
      >
        <div className="flex flex-col justify-center gap-6 p-8 md:p-12 md:order-last">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-12 w-12 text-white">
            <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
          </svg>
          <div>
            <span className="block text-[24px] font-medium text-white">Codex</span>
            <p className="mt-3 max-w-[36ch] text-[16px] leading-relaxed text-white/80">
              Give it the same line as a task and it comes back as a pull request.
            </p>
          </div>
        </div>
        <div className="relative flex items-center pb-10 md:pb-0">
          <div className="mx-8 w-full max-w-[420px] rounded-2xl bg-white p-5 md:mx-auto text-[#18181b] shadow-[0_24px_60px_rgba(10,20,90,0.45)]">
            <div className="flex items-center justify-between gap-2">
              <div className="text-[14.5px] font-semibold">Add the Market Heatmap</div>
              <button
                type="button"
                onClick={() => setCodexRunId((n) => n + 1)}
                title="Replay Codex terminal"
                className="rounded-full p-1 text-black/40 hover:bg-black/5 hover:text-black transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-[12px] text-black/50 font-mono">
              <span className="text-black/40">$</span>
              <span>{codexCmd.slice(0, codexTypedCount)}</span>
              {codexTypedCount < codexCmd.length && (
                <span className="inline-block h-3 w-1.5 animate-pulse bg-black/60" />
              )}
            </div>
            <div className="mt-3 overflow-hidden whitespace-nowrap rounded-lg bg-[#fafafa] font-mono text-[11.5px] leading-[1.75] border border-black/[0.06]">
              <div className="flex justify-between px-3 py-1.5 text-black/55 border-b border-black/[0.05]">
                <span>market-heatmap.tsx</span>
                <span>
                  <span className="text-[#1a7f47]">+288</span>{" "}
                  <span className="text-[#c2412d]">−8</span>
                </span>
              </div>
              <div
                className={`px-3 text-black/50 transition-all duration-300 ${
                  codexStep >= 1 ? "opacity-100" : "opacity-0"
                }`}
              >
                {codexStep === 1 ? "⠋ Reading acme/trading-desk · main" : "✓ Synced acme/trading-desk · main"}
              </div>
              {[
                { text: "+ export function MarketHeatmap() {", cls: "bg-[#e9f7ef] text-[#1a7f47]", minStep: 3 },
                { text: "<main>", cls: "text-black/40", minStep: 4 },
                { text: "− <OldGrid />", cls: "bg-[#fcecea] text-[#c2412d]", minStep: 5 },
                { text: "+ <MarketHeatmap />", cls: "bg-[#e9f7ef] text-[#1a7f47]", minStep: 6 },
              ].map((row, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveDiffLine(activeDiffLine === idx ? null : idx)}
                  className={`block w-full text-left px-3 transition-all duration-300 cursor-pointer ${row.cls} ${
                    codexStep < row.minStep
                      ? "opacity-0 translate-y-1"
                      : activeDiffLine !== null && activeDiffLine !== idx
                      ? "opacity-50"
                      : "opacity-100 translate-y-0"
                  }`}
                >
                  {row.text}
                </button>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="flex items-center gap-2 text-[12.5px] text-black/65">
                <span
                  className={`h-2 w-2 rounded-full ${
                    codexStep < 6 || prState === "creating"
                      ? "bg-amber-500 animate-ping"
                      : prState === "created"
                      ? "bg-blue-600"
                      : "bg-[#1fb866]"
                  }`}
                />
                {codexStep < 6
                  ? "Generating diff…"
                  : prState === "creating"
                  ? "Opening PR…"
                  : prState === "created"
                  ? "PR #42 opened"
                  : "Ready to review"}
              </span>
              <button
                type="button"
                onClick={handleCreatePr}
                className={`rounded-full px-4 py-2 text-[12.5px] font-medium text-white transition-all cursor-pointer ${
                  prState === "created"
                    ? "bg-[#1a7f47] hover:bg-[#15693a]"
                    : "bg-[#18181b] hover:bg-black"
                }`}
              >
                {prState === "creating"
                  ? "Creating…"
                  : prState === "created"
                  ? "✓ PR #42 Merged"
                  : "Create PR"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Card 3: v0 */}
      <div
        className="relative grid grid-cols-1 overflow-hidden rounded-2xl shadow-[0_-16px_48px_rgba(0,0,0,0.5)] md:sticky md:h-[520px] md:grid-cols-2"
        style={{
          background:
            "radial-gradient(60% 70% at 75% 45%, rgba(0, 0, 0, 0.06), transparent 70%), rgb(247, 247, 247)",
          top: "120px",
        }}
      >
        <div className="flex flex-col justify-center gap-6 p-8 md:p-12">
          <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0a0a0a]">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-8 w-8 text-white">
              <path d="M14.066 6.028v2.22h5.729q.075-.001.148.005l-5.853 5.752a2 2 0 0 1-.024-.309V8.247h-2.353v5.45c0 2.322 1.935 4.222 4.258 4.222h5.675v-2.22h-5.675q-.03 0-.059-.003l5.729-5.629q.006.082.006.166v5.465H24v-5.465a4.204 4.204 0 0 0-4.205-4.205zM0 8.245l8.28 9.266c.839.94 2.396.346 2.396-.914V8.245H8.19v5.44l-4.86-5.44Z" />
            </svg>
          </span>
          <div>
            <span className="block text-[24px] font-medium text-[#18181b]">v0</span>
            <p className="mt-3 max-w-[36ch] text-[16px] leading-relaxed text-[#18181b]/60">
              Paste it in the v0 chat and the component shows up in your project.
            </p>
          </div>
        </div>
        <div className="relative flex items-center pb-10 md:pb-0">
          <div className="mx-8 w-full max-w-[420px] rounded-2xl bg-[#0a0a0a] md:mx-auto px-5 py-4 text-white/80 shadow-[0_20px_50px_rgba(0,0,0,0.18)] font-mono text-[12px] leading-[1.75]">
            <div className="flex items-center justify-between font-sans text-[12.5px] text-white/60">
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded bg-black ring-1 ring-white/15">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-3.5 w-3.5 text-white">
                    <path d="M14.066 6.028v2.22h5.729q.075-.001.148.005l-5.853 5.752a2 2 0 0 1-.024-.309V8.247h-2.353v5.45c0 2.322 1.935 4.222 4.258 4.222h5.675v-2.22h-5.675q-.03 0-.059-.003l5.729-5.629q.006.082.006.166v5.465H24v-5.465a4.204 4.204 0 0 0-4.205-4.205zM0 8.245l8.28 9.266c.839.94 2.396.346 2.396-.914V8.245H8.19v5.44l-4.86-5.44Z" />
                  </svg>
                </span>
                <span>{v0Step === 0 ? "Thinking…" : "Thought for 12s"}</span>
              </div>
              <button
                type="button"
                onClick={handleReplayV0}
                title="Replay generation"
                className="rounded-full p-1 text-white/50 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${v0Running ? "animate-spin" : ""}`} />
              </button>
            </div>

            <div className="mt-2.5 truncate rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-white/75">
              <span className="text-white/40">$ </span>
              <span>{v0Cmd.slice(0, v0TypedCount)}</span>
              {v0TypedCount < v0Cmd.length && (
                <span className="ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 animate-pulse bg-white/70" />
              )}
            </div>

            <div className={`mt-3 flex gap-2 transition-all duration-300 ${v0Step >= 1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"}`}>
              <span className="text-[#7fd3a0]">✓</span>
              <span>
                Created <br />
                components/market-heatmap.tsx
              </span>
            </div>
            <div className={`mt-1 flex gap-2 transition-all duration-300 ${v0Step >= 2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"}`}>
              <span className="text-[#7fd3a0]">✓</span> Edited app/page.tsx
            </div>
            <div className="mt-3 flex items-center gap-2">
              <Link
                to="/components/market-heatmap"
                className={`inline-flex items-center gap-1 rounded-md bg-white/[0.1] px-2.5 py-1 font-sans text-[12px] text-white/90 hover:bg-white/[0.18] transition-all ${
                  v0Step >= 3 ? "opacity-100" : "opacity-35 pointer-events-none"
                }`}
              >
                <span>Preview updated</span>
                <ExternalLink className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Card 4: Real code, ready to ship */}
      <div
        className="relative grid grid-cols-1 overflow-hidden rounded-2xl shadow-[0_-16px_48px_rgba(0,0,0,0.5)] md:sticky md:h-[520px] md:grid-cols-2 border border-foreground/[0.08] raised bg-[#0a0a0c]"
        style={{ top: "136px" }}
      >
        <div className="flex flex-col justify-center gap-6 p-8 md:p-12">
          <div>
            <span className="block text-[24px] font-medium text-foreground">Real code, ready to ship</span>
            <p className="mt-3 max-w-[36ch] text-[16px] leading-relaxed text-foreground/75">
              React and Tailwind on shadcn conventions. Every component is source in your repo, yours to edit.
            </p>
          </div>
        </div>
        <div className="relative flex items-center pb-10 md:pb-0">
          <div className="w-full px-8 md:py-10 md:pr-12">
            <div>
              <div role="tablist" className="flex w-fit gap-1 rounded-full bg-foreground/[0.05] p-1 text-[12.5px]">
                <button
                  type="button"
                  role="tab"
                  aria-selected={codeTab === "code"}
                  onClick={() => setCodeTab("code")}
                  className={`rounded-full px-5 py-1.5 capitalize transition-colors duration-200 cursor-pointer ${
                    codeTab === "code"
                      ? "text-foreground bg-white/[0.12] font-medium"
                      : "text-foreground/45 hover:text-foreground/75"
                  }`}
                >
                  code
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={codeTab === "preview"}
                  onClick={() => setCodeTab("preview")}
                  className={`rounded-full px-5 py-1.5 capitalize transition-colors duration-200 cursor-pointer ${
                    codeTab === "preview"
                      ? "text-foreground bg-white/[0.12] font-medium"
                      : "text-foreground/45 hover:text-foreground/75"
                  }`}
                >
                  preview
                </button>
              </div>
              <div className="relative mt-3 h-[360px] overflow-hidden rounded-xl border border-foreground/[0.08] bg-[#111113]">
                {codeTab === "code" ? (
                  <div
                    className="absolute inset-0 transition-opacity duration-300 opacity-100"
                    style={{ maskImage: "linear-gradient(rgb(0, 0, 0) 75%, transparent)" }}
                  >
                    <div className="border-b border-foreground/[0.06] px-4 py-3 text-[13px] text-foreground/80">
                      market-heatmap.tsx
                    </div>
                    <div className="px-4 py-4 text-foreground/80 font-mono text-[12.5px] leading-[1.75]">
                      <div className="flex gap-5">
                        <span className="w-5 shrink-0 text-right text-foreground/25">1</span>
                        <span className="whitespace-pre">
                          <span className="text-[#8f9dff]">import</span> {"{ useMemo, useRef, useState }"}{" "}
                          <span className="text-[#8f9dff]">from</span>{" "}
                          <span className="text-foreground/60">"react"</span>
                        </span>
                      </div>
                      <div className="flex gap-5">
                        <span className="w-5 shrink-0 text-right text-foreground/25">2</span>
                        <span className="whitespace-pre">
                          <span className="text-[#8f9dff]">import</span> {"{ motion, useReducedMotion }"}{" "}
                          <span className="text-[#8f9dff]">from</span>{" "}
                          <span className="text-foreground/60">"motion/react"</span>
                        </span>
                      </div>
                      <div className="flex gap-5">
                        <span className="w-5 shrink-0 text-right text-foreground/25">3</span>
                        <span className="whitespace-pre">
                          <span className="text-[#8f9dff]">import</span> {"{ cn }"}{" "}
                          <span className="text-[#8f9dff]">from</span>{" "}
                          <span className="text-foreground/60">"@/lib/utils"</span>
                        </span>
                      </div>
                      <div className="flex gap-5">
                        <span className="w-5 shrink-0 text-right text-foreground/25">4</span>
                        <span />
                      </div>
                      <div className="flex gap-5">
                        <span className="w-5 shrink-0 text-right text-foreground/25">5</span>
                        <span className="whitespace-pre">
                          <span className="text-[#8f9dff]">export interface</span> MarketHeatmapProps {"{"}
                        </span>
                      </div>
                      <div className="flex gap-5">
                        <span className="w-5 shrink-0 text-right text-foreground/25">6</span>
                        <span className="whitespace-pre pl-4">data?: HeatmapCo[]</span>
                      </div>
                      <div className="flex gap-5">
                        <span className="w-5 shrink-0 text-right text-foreground/25">7</span>
                        <span className="whitespace-pre pl-4">title?: string</span>
                      </div>
                      <div className="flex gap-5">
                        <span className="w-5 shrink-0 text-right text-foreground/25">8</span>
                        <span className="whitespace-pre">{"}"}</span>
                      </div>
                      <div className="flex gap-5">
                        <span className="w-5 shrink-0 text-right text-foreground/25">9</span>
                        <span />
                      </div>
                      <div className="flex gap-5">
                        <span className="w-5 shrink-0 text-right text-foreground/25">10</span>
                        <span className="whitespace-pre">
                          <span className="text-[#8f9dff]">export function</span> MarketHeatmap({"{"} data, title {"}"}) {"{"}
                        </span>
                      </div>
                      <div className="flex gap-5">
                        <span className="w-5 shrink-0 text-right text-foreground/25">11</span>
                        <span className="whitespace-pre pl-4">
                          <span className="text-[#8f9dff]">const</span> reduce = useReducedMotion()
                        </span>
                      </div>
                      <div className="flex gap-5">
                        <span className="w-5 shrink-0 text-right text-foreground/25">12</span>
                        <span className="whitespace-pre pl-4">
                          <span className="text-[#8f9dff]">const</span> [active, setActive] = useState(
                          <span className="text-[#8f9dff]">null</span>)
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center p-4 bg-[#09090d]">
                    <ComponentCardPreview slug="market-heatmap" interactive={true} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card 5: One line to install */}
      <div
        className="relative grid grid-cols-1 overflow-hidden rounded-2xl shadow-[0_-16px_48px_rgba(0,0,0,0.5)] md:sticky md:h-[520px] md:grid-cols-2 border border-foreground/[0.08] raised bg-[#0a0a0c]"
        style={{ top: "152px" }}
      >
        <div className="flex flex-col justify-center gap-6 p-8 md:p-12 md:order-last">
          <div>
            <span className="block text-[24px] font-medium text-foreground">One line to install</span>
            <p className="mt-3 max-w-[36ch] text-[16px] leading-relaxed text-foreground/75">
              The same command works in any project already set up with shadcn. No wrapper package and no runtime dependency.
            </p>
          </div>
        </div>
        <div className="relative flex items-center pb-10 md:pb-0">
          <div className="w-full px-8 md:py-10 md:pl-12">
            <div className="relative flex h-[380px] flex-col justify-center gap-3">
              <button
                type="button"
                onClick={handleCopyInstall}
                className="group flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition-colors bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.06] cursor-pointer"
              >
                <span className="flex-1 truncate font-mono text-[12px] text-foreground/80">
                  {installCmd}
                </span>
                <span className="flex items-center gap-1.5 text-[12px] text-foreground/55 transition-colors group-hover:text-foreground shrink-0">
                  {installCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400 font-medium">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </span>
              </button>
              <div className="overflow-hidden rounded-xl border border-foreground/[0.08] bg-[#111113]">
                <div className="flex items-center justify-between border-b border-foreground/[0.06] px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-foreground/15" />
                    <span className="ml-2 text-[12px] text-foreground/40">Terminal</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setInstallRunId((n) => n + 1)}
                    title="Replay terminal"
                    className="rounded-full p-1 text-foreground/40 hover:bg-white/10 hover:text-foreground transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                  </button>
                </div>
                <div className="h-[178px] px-4 py-3 text-foreground/80 font-mono text-[12px] leading-[1.75]">
                  <div className="truncate">
                    <span className="text-foreground/40">$ </span>
                    <span>{installCmd.slice(0, installTypedCount)}</span>
                    {installTypedCount < installCmd.length && (
                      <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-white/70" />
                    )}
                  </div>
                  <div className={`transition-all duration-300 ${installStep >= 1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"}`}>
                    <span className="text-[#7fd3a0]">✔</span> Checking registry.
                  </div>
                  <div className={`transition-all duration-300 ${installStep >= 2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"}`}>
                    <span className="text-[#7fd3a0]">✔</span> Installing dependencies.
                  </div>
                  <div className={`transition-all duration-300 ${installStep >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"}`}>
                    <span className="text-[#7fd3a0]">✔</span> Created 1 file:
                  </div>
                  <div className={`pl-4 text-foreground/55 transition-all duration-300 ${installStep >= 3 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"}`}>
                    - components/ui/market-heatmap.tsx
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
