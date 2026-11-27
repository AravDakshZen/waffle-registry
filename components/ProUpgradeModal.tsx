import { useEffect } from "react";
import { X, Check, ArrowRight, ShieldCheck } from "lucide-react";
import { Link } from "react-router";

interface ProUpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  componentTitle?: string;
  price_inr?: number;
}

export function ProUpgradeModal({
  isOpen,
  onClose,
  componentTitle,
  price_inr,
}: ProUpgradeModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity animate-in fade-in-0 duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pro-dialog-title"
        className="relative w-full max-w-2xl rounded-[28px] border border-foreground/[0.12] bg-background text-foreground shadow-[0_24px_64px_rgba(0,0,0,0.5)] p-6 sm:p-8 z-10 transition-all animate-in zoom-in-95 fade-in-0 duration-200 my-auto font-sans"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full text-foreground/50 hover:text-foreground hover:bg-foreground/[0.08] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Header Heading */}
        <div className="text-center mb-6">
          <h2
            id="pro-dialog-title"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-sans"
          >
            Unlock Waffle UI Pro
          </h2>
          {componentTitle && (
            <p className="mt-2 text-xs sm:text-sm text-foreground/60 font-sans">
              Get instant access to <strong className="text-foreground">{componentTitle}</strong> and all premium components, prompts & source files.
            </p>
          )}
        </div>

        {/* Single Component Option if price_inr exists */}
        {price_inr && price_inr > 0 && (
          <div className="mb-5 rounded-2xl border border-foreground/[0.12] bg-foreground/[0.03] p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div>
              <div className="font-bold text-foreground text-sm flex items-center gap-1.5">
                <span>Single Component Pass: {componentTitle}</span>
              </div>
              <p className="text-foreground/60 text-[11px] mt-0.5">
                Buy only this component and its source code files with lifetime updates.
              </p>
            </div>
            <Link
              to="/pricing"
              onClick={onClose}
              className="shrink-0 px-4 py-2 rounded-full bg-foreground text-background font-semibold text-xs hover:opacity-90 transition-opacity shadow-sm"
            >
              Buy this component · ₹{price_inr}
            </Link>
          </div>
        )}

        {/* Plans Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {/* PLAN 1: Pro Access - ₹499 */}
          <div className="rounded-2xl border border-foreground/[0.1] bg-foreground/[0.02] p-5 flex flex-col justify-between hover:border-foreground/20 transition-all">
            <div>
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-bold text-base text-foreground font-sans">Pro Access</h3>
                <span className="text-[10px] font-mono font-bold bg-foreground/10 text-foreground px-2 py-0.5 rounded-full">
                  STANDARD
                </span>
              </div>
              <p className="text-xs text-foreground/50 mb-3 font-sans">For developers & creators.</p>

              <div className="flex items-baseline gap-1.5 mb-4">
                <span className="text-3xl font-extrabold font-mono text-foreground">
                  ₹499
                </span>
                <div className="text-[11px] text-foreground/50 leading-tight font-sans">
                  <div>one-time</div>
                  <div className="text-[10px] text-foreground/40">full year updates</div>
                </div>
              </div>

              <Link
                to="/pricing"
                onClick={onClose}
                className="w-full py-2.5 px-4 rounded-full border border-foreground/20 hover:border-foreground/40 hover:bg-foreground/[0.06] text-foreground font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm mb-5 cursor-pointer block text-center"
              >
                <span>Get Pro Access · ₹499</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              {/* Feature List */}
              <ul className="space-y-2.5 text-xs text-foreground/80 font-sans">
                <li className="flex items-start gap-2">
                  <Check className="h-3.5 w-3.5 text-foreground shrink-0 mt-0.5" />
                  <span>All 95+ React & Tailwind components</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-3.5 w-3.5 text-foreground shrink-0 mt-0.5" />
                  <span>Full source files, hooks & utility code</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-3.5 w-3.5 text-foreground shrink-0 mt-0.5" />
                  <span>Copy prompts for Claude, ChatGPT & v0</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-3.5 w-3.5 text-foreground shrink-0 mt-0.5" />
                  <span>CLI & shadcn add integration</span>
                </li>
              </ul>
            </div>
          </div>

          {/* PLAN 2: All-Time Access - ₹999 (Popular) */}
          <div className="relative rounded-2xl border-2 border-foreground/20 bg-foreground/[0.04] p-5 flex flex-col justify-between shadow-lg">
            {/* Popular Badge */}
            <div className="absolute -top-3 right-4 rounded-full bg-foreground text-background px-2.5 py-0.5 text-[10px] font-bold font-mono uppercase tracking-wider shadow">
              BEST VALUE
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <h3 className="font-bold text-base text-foreground font-sans">All-Time Access</h3>
              </div>
              <p className="text-xs text-foreground/50 mb-3 font-sans">Lifetime everything. No renewals.</p>

              <div className="flex items-baseline gap-1.5 mb-4">
                <span className="text-3xl font-extrabold font-mono text-foreground">
                  ₹999
                </span>
                <div className="text-[11px] text-foreground/50 leading-tight font-sans">
                  <div>lifetime</div>
                  <div className="text-[10px] text-foreground/60 font-medium">never pay again</div>
                </div>
              </div>

              <Link
                to="/pricing"
                onClick={onClose}
                className="w-full py-2.5 px-4 rounded-full bg-foreground text-background hover:opacity-90 font-semibold text-xs transition-opacity flex items-center justify-center gap-1.5 shadow-md mb-5 cursor-pointer block text-center"
              >
                <span>Get All-Time Access · ₹999</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              {/* Feature List */}
              <ul className="space-y-2.5 text-xs text-foreground/80 font-sans">
                <li className="flex items-start gap-2">
                  <Check className="h-3.5 w-3.5 text-foreground shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-foreground">Lifetime Access to everything</strong>
                    <p className="text-[10px] text-foreground/50 mt-0.5">Every current and future component.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-3.5 w-3.5 text-foreground shrink-0 mt-0.5" />
                  <span>All full Dashboards & Landing pages</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-3.5 w-3.5 text-foreground shrink-0 mt-0.5" />
                  <span>Waffle Style Kit for AI & Claude Code</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="h-3.5 w-3.5 text-foreground shrink-0 mt-0.5" />
                  <span>Commercial license for unlimited clients</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-foreground/45 border-t border-foreground/[0.08] pt-4 gap-2 font-sans">
          <div className="flex items-center gap-1.5 text-foreground/70">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Prices are in Indian Rupees (INR ₹), taxes included.</span>
          </div>
          <span>Instant code delivery. 100% money-back guarantee.</span>
        </div>
      </div>
    </div>
  );
}
