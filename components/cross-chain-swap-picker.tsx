// provenance: original
"use client"

import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { popupHost, toHost, hostSize, hostView } from "@/components/ui/popup-host"
import { motion, useReducedMotion } from "motion/react"
import { Check, ChevronDown } from "lucide-react"

import { Tip } from "@/components/ui/amount-tip"
import { BUTTON, THUMB } from "@/components/ui/control-classes"
import { cn } from "@/lib/utils"

/* Cross Chain Swap picker.
   2026-10-02 round 2: written for his note on Cross Chain Swap: "the Bitcoin is right under the
   arrow, and the chains look weird in there. Maybe on hover you're able to change the token
   and the chain, and the chain is a little bit more minimal".
   One chip per side in place of two dropdown pills: the token's mark with the network's mark
   small on its corner (left off where the token is the network's own coin, BTC on Bitcoin),
   the symbol and a chevron. Pointing at it says what it holds and that it changes both;
   pressing it opens one picker: a compact row of network marks on top (All first) that
   narrows the list, and the list of every token on every network under it, each row the
   token on its network and the amount held.
   Keyboard: Enter, Space or the down arrow opens it with the list focused; up and down move,
   Enter picks, left and right step the network row, Home and End jump, Escape closes and
   gives focus back to the chip. Tab reaches the network marks.
   The panel is the dropdown look of swap-ticket-modal.tsx (an 18 corner holding 12 rows 6px
   in, white in light, 9% over the ground in dark) and portals into the trigger's document,
   so it opens inside the library's preview frame too. */

const EASE = [0.16, 1, 0.3, 1] as const
const WIDTH = 288

export type PickerAsset = {
  symbol: string
  name: string
  chain: string
  chainSymbol: string
  balance: number
}

type Mark = (symbol: string, size: number) => ReactNode

const upTo = (n: number, dp: number) => n.toLocaleString("en-US", { maximumFractionDigits: dp })

/** a token's mark with its network's mark small on the lower right corner, cut out of it by a
 *  1.5px ring of the page ground */
export function TokenOnChain({ asset, size, mark, ring = "var(--background)" }: { asset: PickerAsset; size: number; mark: Mark; ring?: string }) {
  const badge = Math.round(size * 0.5)
  const own = asset.chainSymbol.toUpperCase() === asset.symbol.toUpperCase()
  return (
    <span aria-hidden className="relative inline-flex shrink-0" style={{ width: size, height: size }}>
      {mark(asset.symbol, size)}
      {!own && (
        <span className="absolute grid place-items-center overflow-hidden rounded-full" style={{ width: badge + 3, height: badge + 3, right: -3, bottom: -3, background: ring }}>
          {mark(asset.chainSymbol, badge)}
        </span>
      )}
    </span>
  )
}

/**
 * The chip and its picker. `value` is the index of the chosen entry in `assets`; `onPick`
 * hears the index of the entry pressed.
 */
export function ChainPicker({
  assets,
  value,
  onPick,
  label,
  mark,
}: {
  assets: PickerAsset[]
  value: number
  onPick: (index: number) => void
  /** the accessible name ("Asset to pay with") */
  label: string
  mark: Mark
}) {
  const reduced = useReducedMotion()
  const uid = useId().replace(/:/g, "")
  const [open, setOpen] = useState(false)
  const [net, setNet] = useState<string>("all")
  const [hi, setHi] = useState(0)
  const [box, setBox] = useState<{ left: number; top: number; above: number; up: boolean } | null>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const current = assets[value] ?? assets[0]

  const chains = [...new Map(assets.map((a) => [a.chain, a.chainSymbol])).entries()]
  const nets = ["all", ...chains.map(([c]) => c)]
  const list = assets.map((a, i) => ({ a, i })).filter(({ a }) => net === "all" || a.chain === net)

  const place = () => {
    const el = btn.current
    if (!el) return
    /* placed and flipped in the popup host's room: the window, or the Browse all card's box,
       in its unscaled units (ui/popup-host.ts) */
    const host = popupHost(el)
    const r = toHost(el.getBoundingClientRect(), host)
    const { height: vh } = hostSize(host)
    /* v: the part of the host that shows (the window, or the card's frame) */
    const v = hostView(host)
    const room = v.top + v.height - r.bottom
    setBox({ left: Math.max(v.left + 8, Math.min(r.right - WIDTH, v.left + v.width - WIDTH - 8)), top: r.bottom + 6, above: vh - r.top + 6, up: room < 320 && r.top - v.top > room })
  }
  useLayoutEffect(() => {
    if (open) place()
  }, [open])
  useEffect(() => {
    if (!open || !btn.current) return
    const doc = btn.current.ownerDocument
    const view = doc.defaultView
    const away = (e: PointerEvent) => !panel.current?.contains(e.target as Node) && !btn.current?.contains(e.target as Node) && setOpen(false)
    doc.addEventListener("pointerdown", away)
    view?.addEventListener("resize", place)
    doc.addEventListener("scroll", place, true)
    const id = setTimeout(() => listRef.current?.focus({ preventScroll: true }), 0)
    return () => {
      clearTimeout(id)
      doc.removeEventListener("pointerdown", away)
      view?.removeEventListener("resize", place)
      doc.removeEventListener("scroll", place, true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])
  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-i="${hi}"]`)?.scrollIntoView({ block: "nearest" })
  }, [hi])

  const show = () => {
    setNet("all")
    setHi(Math.max(0, value))
    setOpen(true)
  }
  const close = () => {
    setOpen(false)
    btn.current?.focus({ preventScroll: true })
  }
  const pick = (i: number) => {
    onPick(i)
    close()
  }
  const stepNet = (by: number) => {
    const next = nets[(nets.indexOf(net) + by + nets.length) % nets.length]
    setNet(next)
    setHi(0)
  }

  const onTriggerKey = (e: ReactKeyboardEvent) => {
    if (!open && (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ")) {
      e.preventDefault()
      show()
    }
  }
  const onPanelKey = (e: ReactKeyboardEvent) => {
    const onNetButton = (e.target as HTMLElement).dataset?.net !== undefined
    if (e.key === "Escape") {
      e.preventDefault()
      e.stopPropagation()
      close()
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      setHi((h) => Math.min(list.length - 1, h + 1))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setHi((h) => Math.max(0, h - 1))
    } else if (e.key === "Home") {
      e.preventDefault()
      setHi(0)
    } else if (e.key === "End") {
      e.preventDefault()
      setHi(Math.max(0, list.length - 1))
    } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault()
      stepNet(e.key === "ArrowRight" ? 1 : -1)
    } else if (e.key === "Enter" && !onNetButton && list[hi]) {
      e.preventDefault()
      pick(list[hi].i)
    }
  }

  /* the panel portals where the trigger's popups go: its document's body, or the Browse all
     card's box (ui/popup-host.ts) */
  const body = popupHost(btn.current)
  const optionId = (k: number) => `${uid}-o${k}`

  return (
    <>
      <Tip tip={`${current.symbol} on ${current.chain}. Press to change the token or the network`}>
        <button
          ref={btn}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label={`${label}: ${current.symbol} on ${current.chain}`}
          onClick={() => (open ? close() : show())}
          onKeyDown={onTriggerKey}
          className={cn(
            "group h-8 shrink-0 gap-1.5 pl-1 pr-2 text-[13px] font-medium",
            BUTTON,
            "no-focus-ring outline-none! focus-visible:shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--foreground)_20%,transparent)]",
          )}
        >
          <TokenOnChain asset={current} size={24} mark={mark} />
          <span className="text-foreground/90">{current.symbol}</span>
          <ChevronDown
            size={14}
            aria-hidden
            className={cn("shrink-0 text-foreground/45 transition-[color,rotate] duration-200 group-hover:text-foreground/90 motion-reduce:transition-none", open && "rotate-180 text-foreground/90")}
          />
        </button>
      </Tip>
      {open &&
        box &&
        body &&
        createPortal(
          <motion.div
            ref={panel}
            role="dialog"
            aria-label={label}
            onKeyDown={onPanelKey}
            initial={{ opacity: 0, y: reduced ? 0 : box.up ? 4 : -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="fixed z-[90] rounded-[18px] border border-foreground/[0.08] bg-background p-1.5 text-foreground tabular-nums dark:bg-[color-mix(in_srgb,var(--foreground)_9%,var(--background))]"
            style={{ left: box.left, width: WIDTH, ...(box.up ? { bottom: box.above } : { top: box.top }), boxShadow: "0 8px 24px var(--card-shadow, rgba(0,0,0,0.35))" }}
          >
            {/* the network row: All, then one mark per network; it narrows the list */}
            <div role="radiogroup" aria-label="Network" className="mb-1 flex items-center gap-1 overflow-x-auto px-0.5 pb-1 [scrollbar-width:none]">
              {nets.map((c) => {
                const on = c === net
                const sym = chains.find(([name]) => name === c)?.[1]
                return (
                  <button
                    key={c}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    aria-label={c === "all" ? "All networks" : c}
                    title={c === "all" ? "All networks" : c}
                    data-net={c}
                    tabIndex={on ? 0 : -1}
                    onClick={() => {
                      setNet(c)
                      setHi(0)
                    }}
                    className={cn(
                      "relative grid h-7 shrink-0 place-items-center rounded-full text-[11.5px] outline-none! no-focus-ring transition-[color,opacity] duration-150 focus-visible:shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--foreground)_20%,transparent)]",
                      c === "all" ? "px-2.5" : "w-7",
                      on ? cn(THUMB, "text-foreground/90") : "text-foreground/60 opacity-70 hover:text-foreground/90 hover:opacity-100",
                    )}
                  >
                    {c === "all" ? "All" : sym ? mark(sym, 18) : c.slice(0, 2)}
                  </button>
                )
              })}
            </div>
            <div
              ref={listRef}
              role="listbox"
              tabIndex={0}
              aria-label={net === "all" ? "Tokens on every network" : `Tokens on ${net}`}
              aria-activedescendant={list[hi] ? optionId(list[hi].i) : undefined}
              className="max-h-[248px] overflow-y-auto rounded-[12px] outline-none! no-focus-ring [scrollbar-width:none]"
            >
              {list.map(({ a, i }, k) => (
                <div
                  key={`${a.symbol}-${a.chain}`}
                  id={optionId(i)}
                  role="option"
                  aria-selected={i === value}
                  data-i={k}
                  onClick={() => pick(i)}
                  onPointerEnter={() => setHi(k)}
                  className={cn("flex h-10 cursor-pointer items-center gap-2.5 rounded-[12px] px-2.5 text-[12.5px] transition-colors duration-150", k === hi && "bg-foreground/[0.06]")}
                >
                  <TokenOnChain asset={a} size={22} mark={mark} />
                  <span className="min-w-0 flex-1 truncate">
                    <span className="text-foreground/90">{a.symbol}</span>
                    <span className="text-foreground/45"> on {a.chain}</span>
                  </span>
                  <span className="shrink-0 text-foreground/60">{upTo(a.balance, 4)}</span>
                  <span className="grid w-4 shrink-0 place-items-center">{i === value && <Check size={14} aria-hidden className="text-foreground/70" />}</span>
                </div>
              ))}
            </div>
          </motion.div>,
          body,
        )}
    </>
  )
}
