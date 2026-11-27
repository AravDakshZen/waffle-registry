import { useState } from "react";

export function TicketConfirmationCard({ isLightMode = false }: { isLightMode?: boolean }) {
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
          <div className="min-w-0 flex-1 pr-3">
            <div className="text-[11px] font-medium tracking-wider uppercase text-neutral-400">TICKET ID</div>
            <div className="text-sm font-mono font-semibold mt-0.5 tracking-tight tabular-nums truncate">{ticketId}</div>
          </div>
          <div className="text-right shrink-0">
            <div className="text-[11px] font-medium tracking-wider uppercase text-neutral-400">AMOUNT</div>
            <div className="text-lg font-bold text-white mt-0.5 tabular-nums">{amount}</div>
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

export default TicketConfirmationCard;

