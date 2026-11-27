import * as React from "react";
import * as ReactDOM from "react-dom";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import * as LucideIcons from "lucide-react";
// import * as PhosphorIcons from "@phosphor-icons/react";
const PhosphorIcons: any = new Proxy({}, {
  get: (_target, prop: string) => {
    if (prop === "__esModule") return true;
    if (prop === "default") return PhosphorIcons;
    return React.forwardRef<any, any>((props, ref) =>
      React.createElement("svg", {
        ref,
        width: "1em",
        height: "1em",
        viewBox: "0 0 256 256",
        fill: "currentColor",
        ...props,
      })
    );
  },
});
import * as ThreeJs from "three";
import * as Motion from "motion/react";
import { transform } from "sucrase";
import { cn } from "../../lib/utils";
import type { ComponentFile } from "../../lib/registry";

// Built-in shared UI primitives & helpers
import * as SwapTicketField from "./swap-ticket-field";
import * as InlineSliderModule from "./inline-slider";
import * as SwapTicketModal from "./swap-ticket-modal";
import * as AmountTip from "./amount-tip";
import * as ControlClasses from "./control-classes";
import * as SegmentedControlModule from "./segmented-control";
import * as ChartOverlay from "./chart-overlay";
import * as BrowserWindowTip from "./browser-window-tip";
import * as PopupHost from "./popup-host";
import * as TokenIconModule from "./TokenIcon";
import * as UseWidthModule from "./use-width";
import * as UsePointedModule from "./use-pointed";
import * as MarketHeatmapSquarifyModule from "./market-heatmap-squarify";
import * as CutoutCardModule from "./cutout-card";
import * as ProjectCardUtilsModule from "./project-card-utils";
import * as InteractiveBentoGalleryModule from "./interactive-bento-gallery";
import * as MacOsDockModule from "./mac-os-dock";
import * as ProductRailGalleryModule from "./product-rail-gallery";
import * as MetalFxModule from "metal-fx";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";

// Built-in Hero-01 / Agency components
import Header from "./hero-01-utils/header";
import HeroSection from "./hero-01-utils/hero";
import BrandSlider from "./hero-01-utils/brand-slider";
import HeroOne from "./hero-01";

// Eagerly discover all built-in UI component and helper modules (Vite environment)
const builtInUiModules =
  typeof (import.meta as any).glob === "function"
    ? (import.meta as any).glob("./*.{tsx,ts}", { eager: true })
    : {};

interface DynamicRunnerProps {
  files: ComponentFile[];
  isLightMode?: boolean;
  onRetry?: () => void;
  onRequestRepair?: (errorDetails: { message: string; stack?: string }) => void;
  fallbackComponent?: React.ReactNode;
}

// React Error Boundary for catching dynamic runtime render errors
interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback: (error: Error, reset: () => void) => React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class DynamicErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Runtime error in DynamicComponentRunner:", error, errorInfo);
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (prevProps.children !== this.props.children && this.state.hasError) {
      this.setState({ hasError: false, error: null });
    }
  }

  reset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError && this.state.error) {
      return this.props.fallback(this.state.error, this.reset);
    }
    return this.props.children;
  }
}

// Safe runtime shims for GSAP, ScrollTrigger, and Lenis in dynamic previews
class DynamicLenisShim {
  callbacks: Function[] = [];
  destroyed = false;
  constructor(_options?: any) {}
  on(_event: string, cb: Function) {
    if (typeof cb === "function") this.callbacks.push(cb);
  }
  off(_event: string, cb: Function) {
    this.callbacks = this.callbacks.filter((c) => c !== cb);
  }
  raf(time: number) {
    if (this.destroyed) return;
    for (const cb of this.callbacks) {
      try { cb({ scroll: window.scrollY || 0, time }); } catch {}
    }
  }
  destroy() {
    this.destroyed = true;
    this.callbacks = [];
  }
  start() {}
  stop() {}
  scrollTo() {}
}

const createDynamicScrollTrigger = () => {
  const stInstance = {
    kill: () => {},
    refresh: () => {},
    update: () => {},
    enable: () => {},
    disable: () => {},
  };
  return {
    register: () => {},
    create: (_config: any) => stInstance,
    getAll: () => [stInstance],
    getById: () => null,
    update: () => {},
    refresh: () => {},
    killAll: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
  };
};

const createDynamicGsap = () => {
  const dummyTween: any = {
    play: () => dummyTween,
    pause: () => dummyTween,
    restart: () => dummyTween,
    reverse: () => dummyTween,
    kill: () => dummyTween,
    progress: (p?: number) => (p !== undefined ? dummyTween : 1),
    time: () => 0,
    duration: () => 0,
    then: (fn: any) => Promise.resolve().then(fn),
  };

  const createTimeline = (_vars?: any) => {
    const tl: any = {
      to: (target: any, vars: any, _position?: any) => {
        gsapShim.to(target, vars);
        return tl;
      },
      from: (target: any, vars: any, _position?: any) => {
        gsapShim.from(target, vars);
        return tl;
      },
      fromTo: (target: any, fromVars: any, toVars: any, _position?: any) => {
        gsapShim.fromTo(target, fromVars, toVars);
        return tl;
      },
      set: (target: any, vars: any, _position?: any) => {
        gsapShim.set(target, vars);
        return tl;
      },
      add: () => tl,
      addLabel: () => tl,
      call: () => tl,
      play: () => tl,
      pause: () => tl,
      restart: () => tl,
      reverse: () => tl,
      kill: () => tl,
      progress: (p?: number) => (p !== undefined ? tl : 1),
    };
    return tl;
  };

  const tickerListeners = new Set<Function>();
  let tickerId: number | null = null;
  const ticker = {
    add: (fn: Function) => {
      if (typeof fn === "function") tickerListeners.add(fn);
      if (tickerId === null && typeof window !== "undefined") {
        const loop = (t: number) => {
          tickerListeners.forEach((cb) => {
            try { cb(t / 1000); } catch {}
          });
          if (tickerListeners.size > 0) {
            tickerId = requestAnimationFrame(loop);
          } else {
            tickerId = null;
          }
        };
        tickerId = requestAnimationFrame(loop);
      }
    },
    remove: (fn: Function) => {
      tickerListeners.delete(fn);
      if (tickerListeners.size === 0 && tickerId !== null) {
        cancelAnimationFrame(tickerId);
        tickerId = null;
      }
    },
    lagSmoothing: () => {},
  };

  const gsapShim: any = {
    registerPlugin: (..._plugins: any[]) => {},
    timeline: createTimeline,
    to: (target: any, vars: any) => {
      if (vars && typeof vars === "object") {
        try {
          const els = typeof target === "string" ? Array.from(document.querySelectorAll(target)) : target instanceof NodeList ? Array.from(target) : Array.isArray(target) ? target : [target];
          els.forEach((el: any) => {
            if (el && el.style) {
              if (vars.opacity !== undefined) el.style.opacity = vars.opacity;
              if (vars.yPercent !== undefined) el.style.transform = `translateY(${vars.yPercent}%)`;
              if (vars.xPercent !== undefined) el.style.transform = `translateX(${vars.xPercent}%)`;
              if (vars.transform) el.style.transform = vars.transform;
            }
          });
        } catch {}
      }
      return dummyTween;
    },
    from: (_target: any, _vars: any) => dummyTween,
    fromTo: (_target: any, _fromVars: any, _toVars: any) => dummyTween,
    set: (target: any, vars: any) => {
      try {
        const els = typeof target === "string" ? Array.from(document.querySelectorAll(target)) : target instanceof NodeList ? Array.from(target) : Array.isArray(target) ? target : [target];
        els.forEach((el: any) => {
          if (el && el.style) Object.assign(el.style, vars);
        });
      } catch {}
      return dummyTween;
    },
    killTweensOf: () => {},
    ticker,
    quickTo: () => () => {},
    quickSetter: () => () => {},
    utils: {
      toArray: (t: any) => (typeof t === "string" ? Array.from(document.querySelectorAll(t)) : Array.isArray(t) ? t : [t]),
      clamp: (min: number, max: number, v: number) => Math.min(Math.max(v, min), max),
      random: (min: number, max: number) => min + Math.random() * (max - min),
    },
    core: {},
  };

  gsapShim.default = gsapShim;
  return gsapShim;
};

// Robust shims for CVA, Radix UI primitives, Lucide / Radix icons, Next.js, and Canvas primitives
const createCvaShim = () => {
  const cva = (base?: any, config?: any) => {
    return (props?: any) => {
      const classes: any[] = [];
      if (base) {
        if (Array.isArray(base)) classes.push(...base);
        else classes.push(base);
      }
      if (config?.variants && props) {
        for (const [vKey, vVal] of Object.entries(props)) {
          if (vVal !== undefined && config.variants[vKey]?.[vVal as any]) {
            classes.push(config.variants[vKey][vVal as any]);
          }
        }
      }
      if (config?.defaultVariants && props) {
        for (const [vKey, defVal] of Object.entries(config.defaultVariants)) {
          if (props[vKey] === undefined && config.variants?.[vKey]?.[defVal as any]) {
            classes.push(config.variants[vKey][defVal as any]);
          }
        }
      }
      if (props?.className) {
        classes.push(props.className);
      }
      return cn(...classes);
    };
  };
  return {
    cva,
    default: cva,
    cx: (...inputs: any[]) => cn(...inputs),
  };
};

const createRadixComponent = (name: string) => {
  const Comp = React.forwardRef<any, any>(({ children, asChild, className, ...props }, ref) => {
    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children as any, {
        ...props,
        ref,
        className: cn((children.props as any)?.className, className),
      });
    }
    const isBtn = /trigger|button|close/i.test(name);
    const isLabel = /label/i.test(name);
    const tag = isBtn ? "button" : isLabel ? "label" : "div";
    return React.createElement(
      tag,
      {
        ref,
        className,
        ...(isBtn ? { type: props.type || "button" } : {}),
        ...props,
      },
      children
    );
  });
  Comp.displayName = `Radix.${name}`;
  return Comp;
};

const createRealGlobe = (canvas: HTMLCanvasElement, options: any = {}) => {
  if (!canvas) return { destroy: () => {} };
  const ctx = canvas.getContext("2d");
  if (!ctx) return { destroy: () => {} };

  let animId: number;
  let destroyed = false;
  const state: any = {
    phi: options.phi || 0,
    theta: options.theta || 0.3,
    width: options.width || 600,
    height: options.height || 600,
  };

  const points: { x: number; y: number; z: number }[] = [];
  const numPoints = 1200;
  for (let i = 0; i < numPoints; i++) {
    const lat = Math.acos(2 * Math.random() - 1) - Math.PI / 2;
    const lon = 2 * Math.PI * Math.random();
    const sinLat = Math.sin(lat);
    const cosLat = Math.cos(lat);
    const sinLon = Math.sin(lon);
    const cosLon = Math.cos(lon);
    points.push({
      x: cosLat * cosLon,
      y: sinLat,
      z: cosLat * sinLon,
    });
  }

  const render = () => {
    if (destroyed) return;
    if (options.onRender) {
      try { options.onRender(state); } catch {}
    }

    const w = (canvas.width = options.width || canvas.offsetWidth * 2 || 800);
    const h = (canvas.height = options.height || canvas.offsetHeight * 2 || 800);
    const radius = Math.min(w, h) * 0.38;
    const cx = w / 2;
    const cy = h / 2;

    ctx.clearRect(0, 0, w, h);

    // Glowing outer atmosphere
    const atmosGrad = ctx.createRadialGradient(cx, cy, radius * 0.9, cx, cy, radius * 1.25);
    atmosGrad.addColorStop(0, "rgba(59, 130, 246, 0.25)");
    atmosGrad.addColorStop(0.5, "rgba(147, 197, 253, 0.1)");
    atmosGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = atmosGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.25, 0, Math.PI * 2);
    ctx.fill();

    // Dark globe base
    const baseGrad = ctx.createRadialGradient(cx - radius * 0.3, cy - radius * 0.3, radius * 0.1, cx, cy, radius);
    baseGrad.addColorStop(0, "#18181b");
    baseGrad.addColorStop(0.8, "#09090b");
    baseGrad.addColorStop(1, "#000000");
    ctx.fillStyle = baseGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();

    // Globe border ring
    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    const cosPhi = Math.cos(state.phi);
    const sinPhi = Math.sin(state.phi);
    const cosTheta = Math.cos(state.theta);
    const sinTheta = Math.sin(state.theta);

    // Draw continent dots
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const x1 = p.x * cosPhi - p.z * sinPhi;
      const z1 = p.x * sinPhi + p.z * cosPhi;
      const y2 = p.y * cosTheta - z1 * sinTheta;
      const z2 = p.y * sinTheta + z1 * cosTheta;

      if (z2 > 0) {
        const px = cx + x1 * radius;
        const py = cy - y2 * radius;
        const alpha = Math.max(0.12, z2) * 0.9;
        const dotSize = Math.max(1, z2 * 2.5);

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, dotSize, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Draw markers
    if (options.markers && Array.isArray(options.markers)) {
      for (const m of options.markers) {
        const [latDeg, lonDeg] = m.location;
        const latRad = (latDeg * Math.PI) / 180;
        const lonRad = (lonDeg * Math.PI) / 180;
        const mx = Math.cos(latRad) * Math.cos(lonRad);
        const my = Math.sin(latRad);
        const mz = Math.cos(latRad) * Math.sin(lonRad);

        const x1 = mx * cosPhi - mz * sinPhi;
        const z1 = mx * sinPhi + mz * cosPhi;
        const y2 = my * cosTheta - z1 * sinTheta;
        const z2 = my * sinTheta + z1 * cosTheta;

        if (z2 > 0.05) {
          const px = cx + x1 * radius;
          const py = cy - y2 * radius;
          const color = options.markerColor || [1, 0.4, 0.1];
          const rgb = `rgb(${Math.round(color[0] * 255)}, ${Math.round(color[1] * 255)}, ${Math.round(color[2] * 255)})`;

          ctx.strokeStyle = rgb;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(px, py, radius * (m.size || 0.06) * 3, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = "#ffffff";
          ctx.beginPath();
          ctx.arc(px, py, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    animId = requestAnimationFrame(render);
  };

  render();

  return {
    destroy: () => {
      destroyed = true;
      cancelAnimationFrame(animId);
    },
  };
};

// Safe Proxy Traps Helper: prevents any "Cannot redefine property: __esModule" or invariant crashes
const createSafeProxyHandler = (getHandler: (target: any, prop: string) => any) => ({
  get: (target: any, prop: string, receiver: any) => {
    if (prop === "__esModule") return true;
    return getHandler(target, prop);
  },
  has: (_target: any, prop: string) => {
    if (prop === "__esModule") return true;
    return true;
  },
  getOwnPropertyDescriptor: (target: any, prop: string) => {
    if (prop === "__esModule") {
      return { value: true, writable: true, enumerable: true, configurable: true };
    }
    return Reflect.getOwnPropertyDescriptor(target, prop);
  },
  defineProperty: (target: any, prop: string, descriptor: PropertyDescriptor) => {
    try {
      Object.defineProperty(target, prop, { ...descriptor, configurable: true, writable: true });
    } catch {}
    return true;
  },
});

const createDialogModule = () => {
  const DialogContext = React.createContext<{ open: boolean; setOpen: (v: boolean) => void }>({ open: false, setOpen: () => {} });
  const Root = ({ children, open: controlledOpen, defaultOpen = false, onOpenChange, ...props }: any) => {
    const [open, setOpenState] = React.useState(controlledOpen !== undefined ? controlledOpen : defaultOpen);
    React.useEffect(() => {
      if (controlledOpen !== undefined) setOpenState(controlledOpen);
    }, [controlledOpen]);
    const setOpen = (v: boolean) => {
      setOpenState(v);
      if (onOpenChange) onOpenChange(v);
    };
    return React.createElement(DialogContext.Provider, { value: { open, setOpen } }, React.createElement("div", props, children));
  };
  Root.displayName = "Dialog";
  const Trigger = React.forwardRef<any, any>(({ asChild, children, onClick, ...props }, ref) => {
    const { setOpen } = React.useContext(DialogContext);
    const handleClick = (e: any) => {
      if (onClick) onClick(e);
      setOpen(true);
    };
    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children as any, { ref, onClick: handleClick, ...props });
    }
    return React.createElement("button", { ref, type: "button", onClick: handleClick, ...props }, children);
  });
  Trigger.displayName = "DialogTrigger";
  const Portal = ({ children }: any) => children;
  Portal.displayName = "DialogPortal";
  const Overlay = React.forwardRef<any, any>(({ className, onClick, ...props }, ref) => {
    const { setOpen } = React.useContext(DialogContext);
    return React.createElement("div", {
      ref,
      onClick: (e: any) => { if (onClick) onClick(e); setOpen(false); },
      className: cn("fixed inset-0 z-50 bg-black/80 backdrop-blur-sm animate-in fade-in-0 duration-200", className),
      ...props
    });
  });
  Overlay.displayName = "DialogOverlay";
  const Content = React.forwardRef<any, any>(({ className, children, ...props }, ref) => {
    const { open, setOpen } = React.useContext(DialogContext);
    if (!open) return null;
    return React.createElement(
      "div",
      { className: "fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-auto" },
      React.createElement(Overlay, null),
      React.createElement(
        "div",
        {
          ref,
          role: "dialog",
          "aria-modal": "true",
          className: cn("relative z-50 w-full max-w-lg rounded-2xl border border-white/15 bg-[#121214] p-6 shadow-2xl text-white animate-in fade-in-0 zoom-in-95 duration-200", className),
          ...props
        },
        children,
        React.createElement(
          "button",
          {
            type: "button",
            onClick: () => setOpen(false),
            className: "absolute right-4 top-4 rounded-sm p-1 text-white/50 hover:text-white transition-colors cursor-pointer",
            "aria-label": "Close"
          },
          React.createElement(LucideIcons.X || "span", { className: "size-4" })
        )
      )
    );
  });
  Content.displayName = "DialogContent";
  const Close = React.forwardRef<any, any>(({ asChild, children, onClick, ...props }, ref) => {
    const { setOpen } = React.useContext(DialogContext);
    const handleClick = (e: any) => { if (onClick) onClick(e); setOpen(false); };
    if (asChild && React.isValidElement(children)) return React.cloneElement(children as any, { ref, onClick: handleClick, ...props });
    return React.createElement("button", { ref, type: "button", onClick: handleClick, ...props }, children);
  });
  Close.displayName = "DialogClose";
  const Header = ({ className, ...props }: any) => React.createElement("div", { className: cn("flex flex-col space-y-1.5 text-center sm:text-left mb-4", className), ...props });
  const Footer = ({ className, ...props }: any) => React.createElement("div", { className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 mt-6", className), ...props });
  const Title = React.forwardRef<any, any>(({ className, ...props }, ref) => React.createElement("h2", { ref, className: cn("text-lg font-semibold leading-none tracking-tight text-white", className), ...props }));
  Title.displayName = "DialogTitle";
  const Description = React.forwardRef<any, any>(({ className, ...props }, ref) => React.createElement("p", { ref, className: cn("text-xs text-white/50 leading-relaxed", className), ...props }));
  Description.displayName = "DialogDescription";
  return {
    Root,
    Dialog: Root,
    Trigger,
    DialogTrigger: Trigger,
    Portal,
    DialogPortal: Portal,
    Overlay,
    DialogOverlay: Overlay,
    Content,
    DialogContent: Content,
    Close,
    DialogClose: Close,
    Header,
    DialogHeader: Header,
    Footer,
    DialogFooter: Footer,
    Title,
    DialogTitle: Title,
    Description,
    DialogDescription: Description,
    Action: Close,
    AlertDialogAction: Close,
    Cancel: Close,
    AlertDialogCancel: Close,
    default: { Root, Trigger, Portal, Overlay, Content, Close, Header, Footer, Title, Description }
  };
};

const createDropdownMenuModule = () => {
  const DropdownContext = React.createContext<{ open: boolean; setOpen: (v: boolean) => void }>({ open: false, setOpen: () => {} });
  const Root = ({ children, open: controlledOpen, defaultOpen = false, onOpenChange, ...props }: any) => {
    const [open, setOpenState] = React.useState(controlledOpen !== undefined ? controlledOpen : defaultOpen);
    React.useEffect(() => {
      if (controlledOpen !== undefined) setOpenState(controlledOpen);
    }, [controlledOpen]);
    const setOpen = (v: boolean) => {
      setOpenState(v);
      if (onOpenChange) onOpenChange(v);
    };
    return React.createElement(DropdownContext.Provider, { value: { open, setOpen } }, React.createElement("div", { className: "relative inline-block text-left", ...props }, children));
  };
  Root.displayName = "DropdownMenu";
  const Trigger = React.forwardRef<any, any>(({ asChild, children, onClick, ...props }, ref) => {
    const { open, setOpen } = React.useContext(DropdownContext);
    const handleClick = (e: any) => {
      if (onClick) onClick(e);
      setOpen(!open);
    };
    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children as any, { ref, onClick: handleClick, "data-state": open ? "open" : "closed", ...props });
    }
    return React.createElement("button", { ref, type: "button", onClick: handleClick, "data-state": open ? "open" : "closed", ...props }, children);
  });
  Trigger.displayName = "DropdownMenuTrigger";
  const Portal = ({ children }: any) => children;
  Portal.displayName = "DropdownMenuPortal";
  const Content = React.forwardRef<any, any>(({ className, align = "start", sideOffset = 4, children, ...props }, ref) => {
    const { open, setOpen } = React.useContext(DropdownContext);
    if (!open) return null;
    return React.createElement(
      React.Fragment,
      null,
      React.createElement("div", {
        className: "fixed inset-0 z-40",
        onClick: (e) => { e.stopPropagation(); setOpen(false); }
      }),
      React.createElement(
        "div",
        {
          ref,
          role: "menu",
          className: cn(
            "absolute z-50 min-w-[10rem] overflow-hidden rounded-xl border border-white/15 bg-[#121214]/95 backdrop-blur-md p-1.5 text-white shadow-2xl animate-in fade-in-0 zoom-in-95 duration-150",
            align === "end" ? "right-0" : align === "center" ? "left-1/2 -translate-x-1/2" : "left-0",
            className
          ),
          style: { marginTop: `${sideOffset}px` },
          ...props
        },
        children
      )
    );
  });
  Content.displayName = "DropdownMenuContent";
  const Item = React.forwardRef<any, any>(({ className, onClick, onSelect, disabled, children, ...props }, ref) => {
    const { setOpen } = React.useContext(DropdownContext);
    const handleClick = (e: any) => {
      if (disabled) return;
      if (onClick) onClick(e);
      if (onSelect) onSelect(e);
      setOpen(false);
    };
    return React.createElement(
      "div",
      {
        ref,
        role: "menuitem",
        onClick: handleClick,
        "aria-disabled": disabled,
        className: cn(
          "relative flex cursor-pointer select-none items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-white/80 outline-none transition-colors hover:bg-white/10 hover:text-white data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
          className
        ),
        ...props
      },
      children
    );
  });
  Item.displayName = "DropdownMenuItem";
  const CheckboxItem = React.forwardRef<any, any>(({ className, checked, onCheckedChange, children, ...props }, ref) => {
    return React.createElement(
      Item,
      {
        ref,
        onClick: () => onCheckedChange && onCheckedChange(!checked),
        className: cn("pl-8", className),
        ...props
      },
      checked && React.createElement(LucideIcons.Check || "span", { className: "absolute left-2 size-3.5" }),
      children
    );
  });
  CheckboxItem.displayName = "DropdownMenuCheckboxItem";
  const RadioItem = React.forwardRef<any, any>(({ className, children, ...props }, ref) => {
    return React.createElement(Item, { ref, className: cn("pl-8", className), ...props }, children);
  });
  RadioItem.displayName = "DropdownMenuRadioItem";
  const RadioGroup = ({ children, ...props }: any) => React.createElement("div", { role: "radiogroup", ...props }, children);
  const Label = React.forwardRef<any, any>(({ className, inset, ...props }, ref) => (
    React.createElement("div", { ref, className: cn("px-2.5 py-1.5 text-[11px] font-semibold text-white/40 uppercase tracking-wider", inset && "pl-8", className), ...props })
  ));
  Label.displayName = "DropdownMenuLabel";
  const Separator = React.forwardRef<any, any>(({ className, ...props }, ref) => (
    React.createElement("div", { ref, className: cn("-mx-1 my-1 h-px bg-white/10", className), ...props })
  ));
  Separator.displayName = "DropdownMenuSeparator";
  const Shortcut = ({ className, ...props }: any) => (
    React.createElement("span", { className: cn("ml-auto text-[10px] tracking-widest text-white/40 font-mono", className), ...props })
  );
  const Group = ({ children, ...props }: any) => React.createElement("div", props, children);
  const Sub = ({ children }: any) => React.createElement("div", { className: "relative" }, children);
  const SubTrigger = React.forwardRef<any, any>(({ className, children, ...props }, ref) => (
    React.createElement(Item, { ref, className: cn("flex justify-between", className), ...props }, children, React.createElement(LucideIcons.ChevronRight || "span", { className: "size-3.5 opacity-60 ml-auto" }))
  ));
  SubTrigger.displayName = "DropdownMenuSubTrigger";
  const SubContent = Content;
  return {
    Root,
    DropdownMenu: Root,
    Trigger,
    DropdownMenuTrigger: Trigger,
    Portal,
    DropdownMenuPortal: Portal,
    Content,
    DropdownMenuContent: Content,
    Item,
    DropdownMenuItem: Item,
    CheckboxItem,
    DropdownMenuCheckboxItem: CheckboxItem,
    RadioItem,
    DropdownMenuRadioItem: RadioItem,
    RadioGroup,
    DropdownMenuRadioGroup: RadioGroup,
    Label,
    DropdownMenuLabel: Label,
    Separator,
    DropdownMenuSeparator: Separator,
    Shortcut,
    DropdownMenuShortcut: Shortcut,
    Group,
    DropdownMenuGroup: Group,
    Sub,
    DropdownMenuSub: Sub,
    SubTrigger,
    DropdownMenuSubTrigger: SubTrigger,
    SubContent,
    DropdownMenuSubContent: SubContent,
    default: { Root, Trigger, Portal, Content, Item, CheckboxItem, RadioItem, RadioGroup, Label, Separator, Shortcut, Group, Sub, SubTrigger, SubContent }
  };
};

const createPopoverModule = (isHover: boolean = false) => {
  const PopoverContext = React.createContext<{ open: boolean; setOpen: (v: boolean) => void }>({ open: false, setOpen: () => {} });
  const Root = ({ children, open: controlledOpen, defaultOpen = false, onOpenChange, ...props }: any) => {
    const [open, setOpenState] = React.useState(controlledOpen !== undefined ? controlledOpen : defaultOpen);
    React.useEffect(() => {
      if (controlledOpen !== undefined) setOpenState(controlledOpen);
    }, [controlledOpen]);
    const setOpen = (v: boolean) => {
      setOpenState(v);
      if (onOpenChange) onOpenChange(v);
    };
    return React.createElement(PopoverContext.Provider, { value: { open, setOpen } }, React.createElement("div", { className: "relative inline-block text-left", ...props }, children));
  };
  Root.displayName = isHover ? "HoverCard" : "Popover";
  const Trigger = React.forwardRef<any, any>(({ asChild, children, onClick, onMouseEnter, onMouseLeave, ...props }, ref) => {
    const { open, setOpen } = React.useContext(PopoverContext);
    const handlers = isHover
      ? {
          onMouseEnter: (e: any) => { if (onMouseEnter) onMouseEnter(e); setOpen(true); },
          onMouseLeave: (e: any) => { if (onMouseLeave) onMouseLeave(e); setOpen(false); },
        }
      : {
          onClick: (e: any) => { if (onClick) onClick(e); setOpen(!open); },
        };
    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children as any, { ref, "data-state": open ? "open" : "closed", ...handlers, ...props });
    }
    return React.createElement("button", { ref, type: "button", "data-state": open ? "open" : "closed", ...handlers, ...props }, children);
  });
  Trigger.displayName = isHover ? "HoverCardTrigger" : "PopoverTrigger";
  const Portal = ({ children }: any) => children;
  Portal.displayName = isHover ? "HoverCardPortal" : "PopoverPortal";
  const Content = React.forwardRef<any, any>(({ className, align = "center", sideOffset = 4, children, ...props }, ref) => {
    const { open, setOpen } = React.useContext(PopoverContext);
    if (!open) return null;
    return React.createElement(
      React.Fragment,
      null,
      !isHover && React.createElement("div", { className: "fixed inset-0 z-40", onClick: (e) => { e.stopPropagation(); setOpen(false); } }),
      React.createElement(
        "div",
        {
          ref,
          role: "dialog",
          className: cn(
            "absolute z-50 w-72 rounded-xl border border-white/15 bg-[#121214] p-4 text-white shadow-2xl outline-none animate-in fade-in-0 zoom-in-95 duration-150",
            align === "end" ? "right-0" : align === "center" ? "left-1/2 -translate-x-1/2" : "left-0",
            className
          ),
          style: { marginTop: `${sideOffset}px` },
          ...props
        },
        children
      )
    );
  });
  Content.displayName = isHover ? "HoverCardContent" : "PopoverContent";
  const Anchor = React.forwardRef<any, any>(({ children, ...props }, ref) => React.createElement("div", { ref, ...props }, children));
  Anchor.displayName = "PopoverAnchor";
  return {
    Root,
    Popover: Root,
    HoverCard: Root,
    Trigger,
    PopoverTrigger: Trigger,
    HoverCardTrigger: Trigger,
    Portal,
    PopoverPortal: Portal,
    HoverCardPortal: Portal,
    Content,
    PopoverContent: Content,
    HoverCardContent: Content,
    Anchor,
    PopoverAnchor: Anchor,
    default: { Root, Trigger, Portal, Content, Anchor }
  };
};

const createSwitchModule = () => {
  const Switch = React.forwardRef<any, any>(({ checked: controlledChecked, defaultChecked = false, onCheckedChange, className, disabled, ...props }, ref) => {
    const [checked, setCheckedState] = React.useState(controlledChecked !== undefined ? controlledChecked : defaultChecked);
    React.useEffect(() => {
      if (controlledChecked !== undefined) setCheckedState(controlledChecked);
    }, [controlledChecked]);
    const toggle = () => {
      if (disabled) return;
      const next = !checked;
      setCheckedState(next);
      if (onCheckedChange) onCheckedChange(next);
    };
    return React.createElement(
      "button",
      {
        ref,
        type: "button",
        role: "switch",
        "aria-checked": checked,
        "data-state": checked ? "checked" : "unchecked",
        disabled,
        onClick: toggle,
        className: cn(
          "peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          checked ? "bg-white" : "bg-white/20",
          className
        ),
        ...props
      },
      React.createElement("span", {
        "data-state": checked ? "checked" : "unchecked",
        className: cn(
          "pointer-events-none block h-4 w-4 rounded-full shadow-lg ring-0 transition-transform duration-200",
          checked ? "translate-x-4 bg-black" : "translate-x-0 bg-white"
        )
      })
    );
  });
  Switch.displayName = "Switch";
  return { Switch, Root: Switch, Thumb: ({ className }: any) => React.createElement("span", { className }), default: Switch };
};

const createCheckboxModule = () => {
  const Checkbox = React.forwardRef<any, any>(({ checked: controlledChecked, defaultChecked = false, onCheckedChange, className, disabled, ...props }, ref) => {
    const [checked, setCheckedState] = React.useState(controlledChecked !== undefined ? controlledChecked : defaultChecked);
    React.useEffect(() => {
      if (controlledChecked !== undefined) setCheckedState(controlledChecked);
    }, [controlledChecked]);
    const toggle = () => {
      if (disabled) return;
      const next = !checked;
      setCheckedState(next);
      if (onCheckedChange) onCheckedChange(next);
    };
    return React.createElement(
      "button",
      {
        ref,
        type: "button",
        role: "checkbox",
        "aria-checked": checked,
        "data-state": checked ? "checked" : "unchecked",
        disabled,
        onClick: toggle,
        className: cn(
          "peer h-4 w-4 shrink-0 rounded-sm border border-white/30 shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer flex items-center justify-center transition-colors",
          checked ? "bg-white text-black" : "bg-white/5",
          className
        ),
        ...props
      },
      checked && React.createElement(LucideIcons.Check || "span", { className: "size-3 stroke-[3]" })
    );
  });
  Checkbox.displayName = "Checkbox";
  return { Checkbox, Root: Checkbox, Indicator: ({ children }: any) => children, default: Checkbox };
};

const createSheetModule = () => {
  const SheetContext = React.createContext<{ open: boolean; setOpen: (v: boolean) => void }>({ open: false, setOpen: () => {} });
  const Root = ({ children, open: controlledOpen, defaultOpen = false, onOpenChange, ...props }: any) => {
    const [open, setOpenState] = React.useState(controlledOpen !== undefined ? controlledOpen : defaultOpen);
    React.useEffect(() => {
      if (controlledOpen !== undefined) setOpenState(controlledOpen);
    }, [controlledOpen]);
    const setOpen = (v: boolean) => {
      setOpenState(v);
      if (onOpenChange) onOpenChange(v);
    };
    return React.createElement(SheetContext.Provider, { value: { open, setOpen } }, React.createElement("div", props, children));
  };
  Root.displayName = "Sheet";
  const Trigger = React.forwardRef<any, any>(({ asChild, children, onClick, ...props }, ref) => {
    const { setOpen } = React.useContext(SheetContext);
    const handleClick = (e: any) => { if (onClick) onClick(e); setOpen(true); };
    if (asChild && React.isValidElement(children)) return React.cloneElement(children as any, { ref, onClick: handleClick, ...props });
    return React.createElement("button", { ref, type: "button", onClick: handleClick, ...props }, children);
  });
  Trigger.displayName = "SheetTrigger";
  const Portal = ({ children }: any) => children;
  Portal.displayName = "SheetPortal";
  const Overlay = React.forwardRef<any, any>(({ className, onClick, ...props }, ref) => {
    const { setOpen } = React.useContext(SheetContext);
    return React.createElement("div", {
      ref,
      onClick: (e: any) => { if (onClick) onClick(e); setOpen(false); },
      className: cn("fixed inset-0 z-50 bg-black/80 backdrop-blur-sm animate-in fade-in-0 duration-200", className),
      ...props
    });
  });
  Overlay.displayName = "SheetOverlay";
  const Content = React.forwardRef<any, any>(({ side = "right", className, children, ...props }, ref) => {
    const { open, setOpen } = React.useContext(SheetContext);
    if (!open) return null;
    const sideClasses: Record<string, string> = {
      top: "inset-x-0 top-0 border-b max-h-[80vh]",
      bottom: "inset-x-0 bottom-0 border-t max-h-[80vh]",
      left: "inset-y-0 left-0 h-full w-3/4 max-w-sm border-r",
      right: "inset-y-0 right-0 h-full w-3/4 max-w-sm border-l",
    };
    return React.createElement(
      React.Fragment,
      null,
      React.createElement(Overlay, null),
      React.createElement(
        "div",
        {
          ref,
          role: "dialog",
          className: cn(
            "fixed z-50 gap-4 bg-[#121214] border-white/15 p-6 shadow-2xl text-white transition ease-in-out duration-300 animate-in slide-in-from-right",
            sideClasses[side] || sideClasses.right,
            className
          ),
          ...props
        },
        children,
        React.createElement(
          "button",
          {
            type: "button",
            onClick: () => setOpen(false),
            className: "absolute right-4 top-4 rounded-sm p-1 text-white/50 hover:text-white transition-colors cursor-pointer",
            "aria-label": "Close"
          },
          React.createElement(LucideIcons.X || "span", { className: "size-4" })
        )
      )
    );
  });
  Content.displayName = "SheetContent";
  const Close = React.forwardRef<any, any>(({ asChild, children, onClick, ...props }, ref) => {
    const { setOpen } = React.useContext(SheetContext);
    const handleClick = (e: any) => { if (onClick) onClick(e); setOpen(false); };
    if (asChild && React.isValidElement(children)) return React.cloneElement(children as any, { ref, onClick: handleClick, ...props });
    return React.createElement("button", { ref, type: "button", onClick: handleClick, ...props }, children);
  });
  Close.displayName = "SheetClose";
  const Header = ({ className, ...props }: any) => React.createElement("div", { className: cn("flex flex-col space-y-2 text-center sm:text-left mb-4", className), ...props });
  const Footer = ({ className, ...props }: any) => React.createElement("div", { className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 mt-auto", className), ...props });
  const Title = React.forwardRef<any, any>(({ className, ...props }, ref) => React.createElement("h2", { ref, className: cn("text-lg font-semibold text-white", className), ...props }));
  Title.displayName = "SheetTitle";
  const Description = React.forwardRef<any, any>(({ className, ...props }, ref) => React.createElement("p", { ref, className: cn("text-xs text-white/50", className), ...props }));
  Description.displayName = "SheetDescription";
  return {
    Root,
    Sheet: Root,
    Trigger,
    SheetTrigger: Trigger,
    Portal,
    SheetPortal: Portal,
    Overlay,
    SheetOverlay: Overlay,
    Content,
    SheetContent: Content,
    Close,
    SheetClose: Close,
    Header,
    SheetHeader: Header,
    Footer,
    SheetFooter: Footer,
    Title,
    SheetTitle: Title,
    Description,
    SheetDescription: Description,
    default: { Root, Trigger, Portal, Overlay, Content, Close, Header, Footer, Title, Description }
  };
};

const createZodShim = () => {
  const schema: any = {
    parse: (val: any) => val,
    safeParse: (val: any) => ({ success: true, data: val }),
    optional: () => schema,
    nullable: () => schema,
    default: () => schema,
    refine: () => schema,
    transform: () => schema,
    min: () => schema,
    max: () => schema,
    email: () => schema,
  };
  const z: any = {
    string: () => schema,
    number: () => schema,
    boolean: () => schema,
    any: () => schema,
    unknown: () => schema,
    array: () => schema,
    object: () => schema,
    record: () => schema,
    enum: () => schema,
    union: () => schema,
    literal: () => schema,
    coerce: {
      number: () => schema,
      string: () => schema,
      boolean: () => schema,
      date: () => schema,
    },
    infer: {} as any,
  };
  return { z, default: z };
};

const createVaulShim = () => {
  const DrawerContext = React.createContext<{ open: boolean; setOpen: (v: boolean) => void }>({ open: false, setOpen: () => {} });
  const Root = ({ children, open: controlledOpen, defaultOpen = false, onOpenChange, ...props }: any) => {
    const [open, setOpenState] = React.useState(controlledOpen !== undefined ? controlledOpen : defaultOpen);
    React.useEffect(() => {
      if (controlledOpen !== undefined) setOpenState(controlledOpen);
    }, [controlledOpen]);
    const setOpen = (v: boolean) => {
      setOpenState(v);
      if (onOpenChange) onOpenChange(v);
    };
    return React.createElement(DrawerContext.Provider, { value: { open, setOpen } }, React.createElement("div", props, children));
  };
  Root.displayName = "DrawerRoot";
  const Trigger = React.forwardRef<any, any>(({ asChild, children, onClick, ...props }, ref) => {
    const { setOpen } = React.useContext(DrawerContext);
    const handleClick = (e: any) => { if (onClick) onClick(e); setOpen(true); };
    if (asChild && React.isValidElement(children)) return React.cloneElement(children as any, { ref, onClick: handleClick, ...props });
    return React.createElement("button", { ref, type: "button", onClick: handleClick, ...props }, children);
  });
  Trigger.displayName = "DrawerTrigger";
  const Portal = ({ children }: any) => children;
  Portal.displayName = "DrawerPortal";
  const Overlay = React.forwardRef<any, any>(({ className, onClick, ...props }, ref) => {
    const { setOpen } = React.useContext(DrawerContext);
    return React.createElement("div", {
      ref,
      onClick: (e: any) => { if (onClick) onClick(e); setOpen(false); },
      className: cn("fixed inset-0 z-50 bg-black/80 backdrop-blur-sm", className),
      ...props
    });
  });
  Overlay.displayName = "DrawerOverlay";
  const Content = React.forwardRef<any, any>(({ className, children, ...props }, ref) => {
    const { open, setOpen } = React.useContext(DrawerContext);
    if (!open) return null;
    return React.createElement(
      React.Fragment,
      null,
      React.createElement(Overlay, null),
      React.createElement(
        "div",
        {
          ref,
          className: cn(
            "fixed inset-x-0 bottom-0 z-50 mt-24 flex h-auto flex-col rounded-t-[20px] border border-white/15 bg-[#141416] p-6 text-white shadow-2xl animate-in slide-in-from-bottom duration-300",
            className
          ),
          ...props
        },
        React.createElement("div", { className: "mx-auto mb-6 h-1.5 w-12 rounded-full bg-white/20" }),
        children
      )
    );
  });
  Content.displayName = "DrawerContent";
  const Title = React.forwardRef<any, any>(({ className, ...props }, ref) => React.createElement("h3", { ref, className: cn("text-base font-semibold leading-none tracking-tight text-white", className), ...props }));
  Title.displayName = "DrawerTitle";
  const Description = React.forwardRef<any, any>(({ className, ...props }, ref) => React.createElement("p", { ref, className: cn("text-xs text-white/50 mt-1", className), ...props }));
  Description.displayName = "DrawerDescription";
  const Close = React.forwardRef<any, any>(({ asChild, children, onClick, ...props }, ref) => {
    const { setOpen } = React.useContext(DrawerContext);
    const handleClick = (e: any) => { if (onClick) onClick(e); setOpen(false); };
    if (asChild && React.isValidElement(children)) return React.cloneElement(children as any, { ref, onClick: handleClick, ...props });
    return React.createElement("button", { ref, type: "button", onClick: handleClick, ...props }, children);
  });
  Close.displayName = "DrawerClose";

  const DrawerObj = Object.assign(Root, {
    Root,
    Trigger,
    Portal,
    Overlay,
    Content,
    Title,
    Description,
    Close,
  });
  DrawerObj.displayName = "Drawer";

  return {
    Drawer: DrawerObj,
    default: DrawerObj,
    ...DrawerObj,
  };
};

const createCmdkModule = () => {
  const Command = React.forwardRef<any, any>(({ className, children, ...props }, ref) => (
    React.createElement("div", { ref, className: cn("flex h-full w-full flex-col overflow-hidden rounded-xl bg-[#0d0d10] text-white border border-white/10 shadow-2xl", className), ...props }, children)
  ));
  Command.displayName = "Command";

  const CommandInput = React.forwardRef<any, any>(({ className, ...props }, ref) => (
    React.createElement("div", { className: "flex items-center border-b border-white/10 px-3" },
      React.createElement(LucideIcons.Search || "span", { className: "mr-2 size-4 shrink-0 opacity-50" }),
      React.createElement("input", { ref, className: cn("flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-white/40 disabled:cursor-not-allowed disabled:opacity-50 text-white", className), ...props })
    )
  ));
  CommandInput.displayName = "CommandInput";

  const CommandList = React.forwardRef<any, any>(({ className, children, ...props }, ref) => (
    React.createElement("div", { ref, className: cn("max-h-[300px] overflow-y-auto overflow-x-hidden p-1.5 faint-scroll", className), ...props }, children)
  ));
  CommandList.displayName = "CommandList";

  const CommandEmpty = React.forwardRef<any, any>(({ className, ...props }, ref) => (
    React.createElement("div", { ref, className: cn("py-6 text-center text-xs text-white/50", className), ...props })
  ));
  CommandEmpty.displayName = "CommandEmpty";

  const CommandGroup = React.forwardRef<any, any>(({ className, heading, children, ...props }, ref) => (
    React.createElement("div", { ref, className: cn("overflow-hidden p-1 text-white/80 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-white/40", className), ...props },
      heading ? React.createElement("div", { "cmdk-group-heading": "", className: "px-2 py-1.5 text-[11px] font-semibold text-white/40 uppercase tracking-wider" }, heading) : null,
      children
    )
  ));
  CommandGroup.displayName = "CommandGroup";

  const CommandSeparator = React.forwardRef<any, any>(({ className, ...props }, ref) => (
    React.createElement("div", { ref, className: cn("-mx-1 h-px bg-white/10 my-1", className), ...props })
  ));
  CommandSeparator.displayName = "CommandSeparator";

  const CommandItem = React.forwardRef<any, any>(({ className, onSelect, onClick, children, ...props }, ref) => (
    React.createElement("div", {
      ref,
      role: "option",
      onClick: (e: any) => { if (onClick) onClick(e); if (onSelect) onSelect(); },
      className: cn("relative flex cursor-pointer select-none items-center rounded-lg px-2.5 py-2 text-xs outline-none hover:bg-white/10 hover:text-white data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 transition-colors text-white/80", className),
      ...props,
    }, children)
  ));
  CommandItem.displayName = "CommandItem";

  const CommandShortcut = ({ className, ...props }: any) => (
    React.createElement("span", { className: cn("ml-auto text-[10px] tracking-widest text-white/40 font-mono", className), ...props })
  );
  CommandShortcut.displayName = "CommandShortcut";

  const CommandPrimitive = Object.assign(Command, {
    Input: CommandInput,
    List: CommandList,
    Empty: CommandEmpty,
    Group: CommandGroup,
    Item: CommandItem,
    Separator: CommandSeparator,
    Shortcut: CommandShortcut,
  });

  return {
    Command: CommandPrimitive,
    CommandInput,
    CommandList,
    CommandEmpty,
    CommandGroup,
    CommandItem,
    CommandSeparator,
    CommandShortcut,
    default: CommandPrimitive,
  };
};

const createRadixModuleShim = (moduleSpecifier: string = "") => {
  const norm = moduleSpecifier.toLowerCase();

  // 1. Stateful Tabs
  if (norm.includes("tab")) {
    const TabsContext = React.createContext<{ active: string; setActive: (v: string) => void }>({
      active: "",
      setActive: () => {},
    });
    const Root = ({ defaultValue, value, onValueChange, children, ...props }: any) => {
      const [current, setCurrent] = React.useState(value || defaultValue || "");
      React.useEffect(() => {
        if (value !== undefined) setCurrent(value);
      }, [value]);
      const setActive = (v: string) => {
        setCurrent(v);
        if (onValueChange) onValueChange(v);
      };
      return React.createElement(TabsContext.Provider, { value: { active: current, setActive } }, React.createElement("div", props, children));
    };
    Root.displayName = "Tabs";
    const List = React.forwardRef<any, any>(({ className, ...props }, ref) => (
      React.createElement("div", { ref, role: "tablist", className: cn("inline-flex h-9 items-center justify-center rounded-lg bg-white/10 p-1 text-white/60", className), ...props })
    ));
    List.displayName = "TabsList";
    const Trigger = React.forwardRef<any, any>(({ value, className, onClick, ...props }, ref) => {
      const { active, setActive } = React.useContext(TabsContext);
      const isSelected = active === value;
      return React.createElement("button", {
        ref,
        role: "tab",
        type: "button",
        "data-state": isSelected ? "active" : "inactive",
        onClick: (e: any) => { if (onClick) onClick(e); setActive(value); },
        className: cn("inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm cursor-pointer", className),
        ...props,
      });
    });
    Trigger.displayName = "TabsTrigger";
    const Content = React.forwardRef<any, any>(({ value, className, ...props }, ref) => {
      const { active } = React.useContext(TabsContext);
      if (active !== value) return null;
      return React.createElement("div", { ref, role: "tabpanel", "data-state": "active", className: cn("mt-2 ring-offset-background focus-visible:outline-none", className), ...props });
    });
    Content.displayName = "TabsContent";
    return {
      Root,
      Tabs: Root,
      List,
      TabsList: List,
      Trigger,
      TabsTrigger: Trigger,
      Content,
      TabsContent: Content,
      default: { Root, Tabs: Root, List, TabsList: List, Trigger, TabsTrigger: Trigger, Content, TabsContent: Content },
    };
  }

  // 2. Stateful Accordion
  if (norm.includes("accordion")) {
    const AccordionContext = React.createContext<{ openMap: Record<string, boolean>; toggle: (v: string) => void }>({
      openMap: {},
      toggle: () => {},
    });
    const Root = ({ defaultValue, children, ...props }: any) => {
      const [openMap, setOpenMap] = React.useState<Record<string, boolean>>(() => {
        if (!defaultValue) return {};
        if (Array.isArray(defaultValue)) {
          const map: Record<string, boolean> = {};
          defaultValue.forEach((d) => (map[d] = true));
          return map;
        }
        return { [defaultValue]: true };
      });
      const toggle = (v: string) => {
        setOpenMap((prev) => ({ ...prev, [v]: !prev[v] }));
      };
      return React.createElement(AccordionContext.Provider, { value: { openMap, toggle } }, React.createElement("div", props, children));
    };
    Root.displayName = "Accordion";
    const ItemContext = React.createContext<string>("");
    const Item = React.forwardRef<any, any>(({ value, className, children, ...props }, ref) => (
      React.createElement(ItemContext.Provider, { value: value || "" }, React.createElement("div", { ref, className: cn("border-b border-white/10", className), ...props }, children))
    ));
    Item.displayName = "AccordionItem";
    const Header = ({ children, className, ...props }: any) => (
      React.createElement("div", { className: cn("flex", className), ...props }, children)
    );
    const Trigger = React.forwardRef<any, any>(({ className, children, onClick, ...props }, ref) => {
      const itemVal = React.useContext(ItemContext);
      const { openMap, toggle } = React.useContext(AccordionContext);
      const isOpen = Boolean(openMap[itemVal]);
      return React.createElement(
        "button",
        {
          ref,
          type: "button",
          "data-state": isOpen ? "open" : "closed",
          onClick: (e: any) => { if (onClick) onClick(e); toggle(itemVal); },
          className: cn("flex flex-1 items-center justify-between py-4 text-sm font-medium transition-all hover:underline cursor-pointer text-white [&[data-state=open]>svg]:rotate-180", className),
          ...props,
        },
        children,
        React.createElement(LucideIcons.ChevronDown || "span", { className: "size-4 shrink-0 transition-transform duration-200 text-white/50" })
      );
    });
    Trigger.displayName = "AccordionTrigger";
    const Content = React.forwardRef<any, any>(({ className, children, ...props }, ref) => {
      const itemVal = React.useContext(ItemContext);
      const { openMap } = React.useContext(AccordionContext);
      if (!openMap[itemVal]) return null;
      return React.createElement("div", { ref, className: cn("overflow-hidden text-xs text-white/70 pb-4 pt-0 leading-relaxed animate-in fade-in-50 duration-200", className), ...props }, children);
    });
    Content.displayName = "AccordionContent";
    return {
      Root,
      Accordion: Root,
      Item,
      AccordionItem: Item,
      Header,
      AccordionHeader: Header,
      Trigger,
      AccordionTrigger: Trigger,
      Content,
      AccordionContent: Content,
      default: {
        Root,
        Accordion: Root,
        Item,
        AccordionItem: Item,
        Header,
        AccordionHeader: Header,
        Trigger,
        AccordionTrigger: Trigger,
        Content,
        AccordionContent: Content,
      },
    };
  }

  // 3. Stateful Dialog / Alert Dialog
  if (norm.includes("dialog")) {
    return createDialogModule();
  }

  // 4. Stateful Dropdown Menu / Context Menu / Menubar
  if (norm.includes("dropdown") || norm.includes("context-menu") || norm.includes("menubar")) {
    return createDropdownMenuModule();
  }

  // 5. Stateful Popover / Hover Card / Tooltip
  if (norm.includes("popover") || norm.includes("hover-card") || norm.includes("tooltip")) {
    return createPopoverModule(norm.includes("hover") || norm.includes("tooltip"));
  }

  // 6. Stateful Sheet
  if (norm.includes("sheet")) {
    return createSheetModule();
  }

  // 7. Stateful Switch
  if (norm.includes("switch")) {
    return createSwitchModule();
  }

  // 8. Stateful Checkbox
  if (norm.includes("checkbox")) {
    return createCheckboxModule();
  }

  // 9. Fallback generic Radix Module Proxy with robust Proxy traps
  const cache: Record<string, any> = {};
  return new Proxy(
    {},
    createSafeProxyHandler((_target, prop: string) => {
      if (prop === "default" || prop === "Root") {
        return cache["Root"] || (cache["Root"] = createRadixComponent("Root"));
      }
      if (prop === "Slot" || prop === "Slottable") {
        return (
          cache[prop] ||
          (cache[prop] = React.forwardRef<any, any>(({ children, ...props }, ref) => {
            if (React.isValidElement(children)) {
              return React.cloneElement(children as any, {
                ...props,
                ref,
                className: cn((children.props as any)?.className, props.className),
              });
            }
            return children;
          }))
        );
      }
      if (!cache[prop]) {
        cache[prop] = createRadixComponent(prop);
      }
      return cache[prop];
    })
  );
};

const createRadixIconsShim = () => {
  return new Proxy(
    {},
    createSafeProxyHandler((_target, prop: string) => {
      if ((LucideIcons as any)[prop]) {
        return (LucideIcons as any)[prop];
      }
      return (props: any) =>
        React.createElement(
          "svg",
          {
            width: 16,
            height: 16,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 2,
            strokeLinecap: "round",
            strokeLinejoin: "round",
            ...props,
          },
          React.createElement("circle", { cx: 12, cy: 12, r: 8 }),
          React.createElement("path", { d: "m10 14 4-4" })
        );
    })
  );
};

const createSafeModuleProxy = (moduleName: string) => {
  const DummyComponent = React.forwardRef<any, any>(({ children, className, ...props }, ref) =>
    React.createElement("div", { ref, className, "data-shim": moduleName, ...props }, children)
  );
  DummyComponent.displayName = `Shim.${moduleName.split("/").pop() || moduleName}`;
  return new Proxy(
    {},
    createSafeProxyHandler((_target, prop: string) => {
      if (prop === "default") return DummyComponent;
      if (typeof prop === "symbol") return undefined;
      return DummyComponent;
    })
  );
};

// ============================================================================
// Built-in authentic shadcn/ui primitives for sandbox runtime execution
// ============================================================================
const buttonVariants = (props?: any) => {
  const variant = props?.variant || "default";
  const size = props?.size || "default";
  const variantClasses: Record<string, string> = {
    default: "bg-white text-black hover:bg-white/90 shadow-sm",
    destructive: "bg-rose-600 text-white hover:bg-rose-700 shadow-sm",
    outline: "border border-white/20 bg-transparent text-white hover:bg-white/10 shadow-sm",
    secondary: "bg-white/10 text-white hover:bg-white/15 shadow-sm",
    ghost: "text-white/80 hover:bg-white/10 hover:text-white",
    link: "text-blue-400 underline-offset-4 hover:underline",
  };
  const sizeClasses: Record<string, string> = {
    default: "h-9 px-4 py-2 text-sm",
    sm: "h-8 rounded-lg px-3 text-xs",
    lg: "h-10 rounded-xl px-6 text-base",
    icon: "h-9 w-9 p-0",
  };
  return cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/30 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer select-none",
    variantClasses[variant] || variantClasses.default,
    sizeClasses[size] || sizeClasses.default,
    props?.className
  );
};

const Button = React.forwardRef<any, any>(({ asChild, className, variant, size, children, ...props }, ref) => {
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as any, {
      ref,
      className: cn(buttonVariants({ variant, size }), (children.props as any)?.className, className),
      ...props,
    });
  }
  return React.createElement(
    "button",
    {
      ref,
      type: props.type || "button",
      className: buttonVariants({ variant, size, className }),
      ...props,
    },
    children
  );
});
Button.displayName = "Button";

const Input = React.forwardRef<any, any>(({ className, type = "text", ...props }, ref) => {
  return React.createElement("input", {
    ref,
    type,
    className: cn(
      "flex h-9 w-full rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-sm text-white shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-white/40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/30 disabled:cursor-not-allowed disabled:opacity-50",
      className
    ),
    ...props,
  });
});
Input.displayName = "Input";

const Label = React.forwardRef<any, any>(({ className, ...props }, ref) => {
  return React.createElement("label", {
    ref,
    className: cn("text-xs font-medium text-white/80 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70", className),
    ...props,
  });
});
Label.displayName = "Label";

const Card = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("div", { ref, className: cn("rounded-2xl border border-white/10 bg-[#0d0d10] text-white shadow-xl", className), ...props })
));
const CardHeader = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("div", { ref, className: cn("flex flex-col space-y-1.5 p-6", className), ...props })
));
const CardTitle = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("h3", { ref, className: cn("font-semibold leading-none tracking-tight text-white", className), ...props })
));
const CardDescription = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("p", { ref, className: cn("text-xs text-white/50 leading-relaxed", className), ...props })
));
const CardContent = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("div", { ref, className: cn("p-6 pt-0", className), ...props })
));
const CardFooter = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("div", { ref, className: cn("flex items-center p-6 pt-0", className), ...props })
));

const badgeVariants = (props?: any) => {
  const variant = props?.variant || "default";
  const map: Record<string, string> = {
    default: "border-transparent bg-white text-black hover:bg-white/80",
    secondary: "border-transparent bg-white/10 text-white hover:bg-white/20",
    destructive: "border-transparent bg-rose-600 text-white hover:bg-rose-700",
    outline: "text-white border-white/20",
  };
  return cn(
    "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
    map[variant] || map.default,
    props?.className
  );
};
const Badge = ({ className, variant, ...props }: any) =>
  React.createElement("div", { className: badgeVariants({ variant, className }), ...props });

const Separator = React.forwardRef<any, any>(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => (
  React.createElement("div", {
    ref,
    role: decorative ? "none" : "separator",
    "aria-orientation": orientation,
    className: cn(
      "shrink-0 bg-white/10",
      orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
      className
    ),
    ...props,
  })
));

const SidebarContext = React.createContext<any>({
  state: "expanded",
  open: true,
  setOpen: () => {},
  isMobile: false,
  openMobile: false,
  setOpenMobile: () => {},
  toggleSidebar: () => {},
});

const useSidebar = () => React.useContext(SidebarContext);

const SidebarProvider = ({ children, defaultOpen = true, className, ...props }: any) => {
  const [open, setOpen] = React.useState(defaultOpen);
  const toggleSidebar = React.useCallback(() => setOpen((prev: boolean) => !prev), []);
  const value = React.useMemo(() => ({
    state: open ? "expanded" : "collapsed",
    open,
    setOpen,
    isMobile: false,
    openMobile: false,
    setOpenMobile: () => {},
    toggleSidebar,
  }), [open, toggleSidebar]);

  return React.createElement(
    SidebarContext.Provider,
    { value },
    React.createElement(
      "div",
      {
        className: cn("group/sidebar-wrapper flex min-h-screen w-full has-[[data-variant=inset]]:bg-[#09090b] text-white", className),
        ...props,
      },
      children
    )
  );
};

const Sidebar = React.forwardRef<any, any>(({ side = "left", variant = "sidebar", collapsible = "offcanvas", className, children, ...props }, ref) => (
  React.createElement(
    "aside",
    {
      ref,
      "data-side": side,
      "data-variant": variant,
      className: cn("flex flex-col shrink-0 w-64 border-r border-white/10 bg-[#0d0d10] text-white transition-all", className),
      ...props,
    },
    children
  )
));

const SidebarHeader = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("div", { ref, className: cn("flex flex-col gap-2 p-3 border-b border-white/5", className), ...props })
));
const SidebarContent = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("div", { ref, className: cn("flex flex-1 flex-col gap-2 overflow-auto p-3 faint-scroll", className), ...props })
));
const SidebarFooter = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("div", { ref, className: cn("flex flex-col gap-2 p-3 border-t border-white/5 mt-auto", className), ...props })
));
const SidebarGroup = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("div", { ref, className: cn("relative flex w-full min-w-0 flex-col p-1.5", className), ...props })
));
const SidebarGroupLabel = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("div", { ref, className: cn("text-[11px] font-medium text-white/40 px-2 py-1 tracking-wider uppercase", className), ...props })
));
const SidebarGroupContent = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("div", { ref, className: cn("w-full text-sm", className), ...props })
));
const SidebarMenu = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("ul", { ref, className: cn("flex w-full min-w-0 flex-col gap-1", className), ...props })
));
const SidebarMenuItem = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("li", { ref, className: cn("group/menu-item relative list-none", className), ...props })
));
const SidebarMenuButton = React.forwardRef<any, any>(({ asChild, isActive, className, children, ...props }, ref) => {
  const baseClass = cn(
    "flex w-full items-center gap-2.5 overflow-hidden rounded-lg p-2 text-left text-xs font-medium text-white/70 hover:bg-white/10 hover:text-white transition-colors cursor-pointer",
    isActive && "bg-white/10 text-white font-semibold",
    className
  );
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as any, {
      ref,
      className: cn(baseClass, (children.props as any)?.className),
      ...props,
    });
  }
  return React.createElement("button", { ref, type: "button", className: baseClass, ...props }, children);
});
const SidebarMenuSub = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("ul", { ref, className: cn("mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-white/10 px-2.5 py-0.5", className), ...props })
));
const SidebarMenuSubItem = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("li", { ref, className: cn("list-none", className), ...props })
));
const SidebarMenuSubButton = React.forwardRef<any, any>(({ asChild, isActive, className, children, ...props }, ref) => {
  const baseClass = cn(
    "flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-xs text-white/60 hover:bg-white/10 hover:text-white transition-colors",
    isActive && "bg-white/10 text-white",
    className
  );
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as any, { ref, className: cn(baseClass, (children.props as any)?.className), ...props });
  }
  return React.createElement("a", { ref, className: baseClass, ...props }, children);
});
const SidebarRail = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("div", { ref, className: cn("absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-white/20 sm:flex", className), ...props })
));
const SidebarInset = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("main", { ref, className: cn("relative flex min-h-screen flex-1 flex-col bg-[#09090b] overflow-hidden", className), ...props })
));
const SidebarTrigger = React.forwardRef<any, any>(({ className, onClick, ...props }, ref) => {
  const { toggleSidebar } = useSidebar();
  return React.createElement(
    "button",
    {
      ref,
      type: "button",
      onClick: (e: any) => { if (onClick) onClick(e); toggleSidebar(); },
      className: cn("inline-flex items-center justify-center rounded-lg p-2 text-white/70 hover:bg-white/10 hover:text-white transition-colors cursor-pointer", className),
      ...props,
    },
    React.createElement(LucideIcons.PanelLeft || "span", { className: "size-4" })
  );
});
const SidebarInput = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement(Input, { ref, className: cn("h-8 w-full bg-white/5 shadow-none", className), ...props })
));
const SidebarMenuAction = React.forwardRef<any, any>(({ className, asChild = false, showOnHover = false, children, ...props }, ref) => {
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as any, {
      ref,
      className: cn("absolute right-1 top-1.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-white/70 hover:bg-white/10 hover:text-white", className),
      ...props,
    });
  }
  return React.createElement("button", {
    ref,
    type: "button",
    className: cn("absolute right-1 top-1.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-white/70 hover:bg-white/10 hover:text-white", className),
    ...props
  }, children);
});
const SidebarMenuBadge = React.forwardRef<any, any>(({ className, children, ...props }, ref) => (
  React.createElement("div", { ref, className: cn("pointer-events-none absolute right-1 flex h-5 min-w-5 select-none items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums text-white/50", className), ...props }, children)
));
const SidebarMenuSkeleton = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("div", { ref, className: cn("flex h-8 items-center gap-2 rounded-md px-2 bg-white/5 animate-pulse", className), ...props })
));

const Breadcrumb = React.forwardRef<any, any>(({ ...props }, ref) => React.createElement("nav", { ref, "aria-label": "breadcrumb", ...props }));
const BreadcrumbList = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("ol", { ref, className: cn("flex flex-wrap items-center gap-1.5 break-words text-xs text-white/50 sm:gap-2.5", className), ...props })
));
const BreadcrumbItem = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("li", { ref, className: cn("inline-flex items-center gap-1.5", className), ...props })
));
const BreadcrumbLink = React.forwardRef<any, any>(({ asChild, className, children, ...props }, ref) => {
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as any, { ref, className: cn("transition-colors hover:text-white", className), ...props });
  }
  return React.createElement("a", { ref, className: cn("transition-colors hover:text-white cursor-pointer", className), ...props }, children);
});
const BreadcrumbPage = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("span", { ref, role: "link", "aria-disabled": "true", "aria-current": "page", className: cn("font-normal text-white", className), ...props })
));
const BreadcrumbSeparator = ({ children, className, ...props }: any) => (
  React.createElement("li", { role: "presentation", "aria-hidden": "true", className: cn("[&>svg]:size-3.5 text-white/40", className), ...props }, children || React.createElement(LucideIcons.ChevronRight || "span"))
);

const Table = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("div", { className: "relative w-full overflow-auto" }, React.createElement("table", { ref, className: cn("w-full caption-bottom text-sm", className), ...props }))
));
const TableHeader = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("thead", { ref, className: cn("[&_tr]:border-b border-white/10", className), ...props })
));
const TableBody = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("tbody", { ref, className: cn("[&_tr:last-child]:border-0", className), ...props })
));
const TableFooter = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("tfoot", { ref, className: cn("border-t border-white/10 bg-white/5 font-medium [&>tr]:last:border-b-0", className), ...props })
));
const TableRow = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("tr", { ref, className: cn("border-b border-white/10 transition-colors hover:bg-white/5 data-[state=selected]:bg-white/10", className), ...props })
));
const TableHead = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("th", { ref, className: cn("h-10 px-3 text-left align-middle font-medium text-white/50 [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className), ...props })
));
const TableCell = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("td", { ref, className: cn("p-3 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className), ...props })
));
const TableCaption = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("caption", { ref, className: cn("mt-4 text-xs text-white/40", className), ...props })
));

const Avatar = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("span", { ref, className: cn("relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full border border-white/10 bg-white/10", className), ...props })
));
const AvatarImage = React.forwardRef<any, any>(({ className, src, alt, ...props }, ref) => (
  React.createElement("img", { ref, src, alt: alt || "", className: cn("aspect-square h-full w-full object-cover", className), ...props })
));
const AvatarFallback = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("span", { ref, className: cn("flex h-full w-full items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white", className), ...props })
));

const TooltipProvider = ({ children }: any) => React.createElement(React.Fragment, null, children);
const Tooltip = ({ children }: any) => React.createElement(React.Fragment, null, children);
const TooltipTrigger = React.forwardRef<any, any>(({ asChild, children, ...props }, ref) => {
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as any, { ref, ...props });
  }
  return React.createElement("button", { ref, type: "button", ...props }, children);
});
const TooltipContent = React.forwardRef<any, any>(({ className, children, ...props }, ref) => (
  React.createElement("div", { ref, className: cn("z-50 overflow-hidden rounded-md bg-white text-black px-3 py-1.5 text-xs font-medium shadow-md", className), ...props }, children)
));

const Collapsible = ({ children, ...props }: any) => React.createElement("div", props, children);
const CollapsibleTrigger = React.forwardRef<any, any>(({ asChild, children, ...props }, ref) => {
  if (asChild && React.isValidElement(children)) return React.cloneElement(children as any, { ref, ...props });
  return React.createElement("button", { ref, type: "button", ...props }, children);
});
const CollapsibleContent = ({ children, ...props }: any) => React.createElement("div", props, children);

const Skeleton = ({ className, ...props }: any) => (
  React.createElement("div", { className: cn("animate-pulse rounded-md bg-white/10", className), ...props })
);

const ChartContainer = React.forwardRef<any, any>(({ className, children, ...props }, ref) => (
  React.createElement("div", { ref, className: cn("flex aspect-video justify-center text-xs", className), ...props }, children)
));
const ChartTooltip = ({ children }: any) => React.createElement("div", null, children);
const ChartTooltipContent = React.forwardRef<any, any>(({ className, ...props }, ref) => (
  React.createElement("div", { ref, className: cn("rounded-lg border border-white/15 bg-[#141416] p-2 shadow-md text-white text-xs", className), ...props })
));

export function compileComponentBundle(files: ComponentFile[]): {
  success: boolean;
  Component?: React.ComponentType<any>;
  error?: string;
  errorStack?: string;
} {
  if (!files || files.length === 0) {
    return { success: false, error: "No source files provided for compilation." };
  }

  // Auto-unpack JSON component bundle if single file with JSON string is passed
  if (files.length === 1 && files[0].content?.trim().startsWith("{")) {
    try {
      const parsed = JSON.parse(files[0].content);
      if (Array.isArray(parsed.files) && parsed.files.length > 0) {
        files = parsed.files.map((f: any) => ({
          name: f.name || f.path || "index.tsx",
          path: f.path || f.name,
          content: f.content || "",
          language: f.language || "typescript",
        }));
      }
    } catch {}
  }

  try {
    // Virtual module registry cache
    const modules: Record<string, any> = {};
    const compilingSet = new Set<string>();

    // Standard library packages & UI primitives scope
    const getPackage = (specifier: string): any => {
      // Core React packages with seamless default exports
      if (specifier === "react" || specifier.startsWith("react/")) {
        return (React as any).default ? React : { ...React, default: React };
      }
      if (specifier === "react-dom" || specifier.startsWith("react-dom/")) {
        const domBase = (ReactDOM as any).default ? ReactDOM : { ...ReactDOM, default: ReactDOM };
        return {
          ...domBase,
          createPortal: (children: React.ReactNode, container: any, key?: any) => {
            if (!container || container === document.body || container === document.documentElement) {
              return children;
            }
            try {
              return (ReactDOM.createPortal as any)(children, container, key);
            } catch {
              return children;
            }
          },
        };
      }
      if (specifier === "lucide-react") {
        return { ...LucideIcons, default: LucideIcons };
      }
      if (
        specifier === "motion" ||
        specifier.startsWith("motion/") ||
        specifier === "framer-motion" ||
        specifier.startsWith("framer-motion/")
      ) {
        const motionFn: any = (Motion as any).motion || Motion;
        const animatePresenceComp: any = (Motion as any).AnimatePresence;
        const reducedMotionHook: any = (Motion as any).useReducedMotion;

        const motionModule: any = {
          ...Motion,
          default: motionFn,
          motion: motionFn,
          AnimatePresence: animatePresenceComp,
          useReducedMotion: reducedMotionHook,
        };
        if (typeof motionFn === "function") {
          try {
            Object.setPrototypeOf(motionModule, motionFn);
          } catch {}
        }
        return motionModule;
      }
      if (specifier === "@/lib/utils" || specifier.endsWith("/utils") || specifier === "clsx" || specifier === "tailwind-merge") {
        return { cn, default: cn, clsx: cn, twMerge: cn };
      }

      // Class Variance Authority (cva / cx)
      if (specifier === "class-variance-authority" || specifier.endsWith("/cva")) {
        return createCvaShim();
      }

      // Radix UI Slot
      if (specifier === "@radix-ui/react-slot") {
        const Slot = React.forwardRef<any, any>(({ children, ...props }, ref) => {
          if (React.isValidElement(children)) {
            return React.cloneElement(children as any, {
              ...props,
              ref,
              className: cn((children.props as any)?.className, props.className),
            });
          }
          return children;
        });
        const Slottable = ({ children }: any) => children;
        return { Slot, Slottable, default: Slot };
      }

      // Radix Icons
      if (specifier === "@radix-ui/react-icons") {
        return createRadixIconsShim();
      }

      // Radix UI Primitives (@radix-ui/react-*)
      if (specifier.startsWith("@radix-ui/")) {
        return createRadixModuleShim(specifier);
      }

      // Next Themes
      if (specifier === "next-themes") {
        return {
          useTheme: () => ({
            theme: "dark",
            resolvedTheme: "dark",
            setTheme: () => {},
            themes: ["light", "dark", "system"],
          }),
          ThemeProvider: ({ children }: any) => children,
        };
      }

      // Embla Carousel
      if (specifier === "embla-carousel-react" || specifier.includes("embla")) {
        const useEmblaCarousel: any = () => {
          const [selectedIndex, setSelectedIndex] = React.useState(0);
          const containerRef = React.useRef<HTMLDivElement>(null);
          const api: any = {
            scrollPrev: () => setSelectedIndex((i) => Math.max(0, i - 1)),
            scrollNext: () => setSelectedIndex((i) => i + 1),
            canScrollPrev: () => selectedIndex > 0,
            canScrollNext: () => true,
            scrollTo: (index: number) => setSelectedIndex(index),
            selectedScrollSnap: () => selectedIndex,
            scrollSnapList: () => [0, 1, 2, 3, 4],
            on: () => api,
            off: () => api,
          };
          return [containerRef, api];
        };
        useEmblaCarousel.__esModule = true;
        useEmblaCarousel.default = useEmblaCarousel;
        useEmblaCarousel.useEmblaCarousel = useEmblaCarousel;
        return useEmblaCarousel;
      }

      // Zod schema builder
      if (specifier === "zod" || specifier.endsWith("/zod")) {
        return createZodShim();
      }

      // CMDK (Command Palette)
      if (specifier === "cmdk") {
        return createCmdkModule();
      }

      // React Resizable Panels
      if (specifier === "react-resizable-panels") {
        const PanelGroup = React.forwardRef<any, any>(({ direction = "horizontal", className, children, ...props }, ref) => (
          React.createElement("div", { ref, className: cn("flex w-full h-full min-h-[240px] rounded-xl border border-white/10 overflow-hidden bg-[#0d0d10]", direction === "vertical" ? "flex-col" : "flex-row", className), ...props }, children)
        ));
        const Panel = React.forwardRef<any, any>(({ className, children, defaultSize, minSize, maxSize, order, id, collapsedSize, collapsible, ...props }, ref) => (
          React.createElement("div", { ref, className: cn("flex-1 p-4 overflow-auto", className), ...props }, children)
        ));
        const PanelResizeHandle = React.forwardRef<any, any>(({ className, ...props }, ref) => (
          React.createElement("div", { ref, className: cn("relative flex w-1.5 items-center justify-center bg-white/10 hover:bg-white/20 transition-colors cursor-col-resize", className), ...props },
            React.createElement("div", { className: "z-10 flex h-4 w-1 rounded-full bg-white/40" })
          )
        ));
        return { PanelGroup, Panel, PanelResizeHandle, default: { PanelGroup, Panel, PanelResizeHandle }, __esModule: true };
      }

      // React Tweet (Magic UI Tweet Card & Client Tweet Card)
      if (specifier === "react-tweet" || specifier.startsWith("react-tweet/")) {
        const sampleTweet = {
          id_str: "1668408059125702661",
          text: "Building delightful web experiences with Waffle UI components and modern frontend stack.",
          user: {
            name: "Waffle UI",
            screen_name: "waffle_ui",
            profile_image_url_https: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
            verified: true,
          },
          entities: {
            hashtags: [],
            urls: [],
            user_mentions: [],
            symbols: [],
            media: [],
          },
          photos: [],
          created_at: "2026-11-20T12:00:00.000Z",
        };
        const enrichTweet = (t: any) => ({
          ...sampleTweet,
          ...t,
          user: { ...sampleTweet.user, ...(t?.user || {}) },
          entities: { ...sampleTweet.entities, ...(t?.entities || {}) },
        });
        const getTweet = async (_id?: string) => sampleTweet;
        const Tweet = React.forwardRef<any, any>(({ ...props }, ref) =>
          React.createElement("div", { ref, className: "rounded-xl border border-white/10 p-4 bg-[#0d0d10] text-white", ...props }, sampleTweet.text)
        );
        return {
          enrichTweet,
          getTweet,
          Tweet,
          ClientTweetCard: Tweet,
          default: Tweet,
          __esModule: true,
        };
      }

      // Vaul (Drawer)
      if (specifier === "vaul") {
        return createVaulShim();
      }

      // Sonner (Toasts)
      if (specifier === "sonner") {
        const toast: any = (msg: string, opts?: any) => console.log("[Toast]", msg, opts);
        toast.success = (msg: string) => console.log("[Toast Success]", msg);
        toast.error = (msg: string) => console.log("[Toast Error]", msg);
        toast.info = (msg: string) => console.log("[Toast Info]", msg);
        const Toaster = () => React.createElement("div", { className: "fixed bottom-4 right-4 z-50 pointer-events-none" });
        return { toast, Toaster, default: toast };
      }

      // Phosphor Icons
      if (specifier === "@phosphor-icons/react" || specifier.startsWith("@phosphor-icons/react/")) {
        return PhosphorIcons;
      }

      // Three.js
      if (specifier === "three" || specifier.startsWith("three/")) {
        return ThreeJs;
      }

      // Next.js Link & Image & Navigation
      if (specifier === "next/link") {
        const Link: any = React.forwardRef<any, any>(({ href, children, ...props }, ref) =>
          React.createElement("a", { href: href || "#", ref, ...props }, children)
        );
        Link.__esModule = true;
        Link.default = Link;
        Link.Link = Link;
        return Link;
      }
      if (specifier === "next/image") {
        const Image: any = React.forwardRef<any, any>(({ src, alt, width, height, ...props }, ref) =>
          React.createElement("img", {
            src: typeof src === "object" ? src?.src || "" : src,
            alt: alt || "",
            width,
            height,
            ref,
            ...props,
          })
        );
        Image.__esModule = true;
        Image.default = Image;
        Image.Image = Image;
        return Image;
      }
      if (specifier === "next/navigation" || specifier === "next/router") {
        return {
          useRouter: () => ({
            push: () => {},
            replace: () => {},
            back: () => {},
            forward: () => {},
            refresh: () => {},
            prefetch: () => {},
          }),
          usePathname: () => (typeof window !== "undefined" ? window.location.pathname || "/" : "/"),
          useSearchParams: () => (typeof window !== "undefined" ? new URLSearchParams(window.location.search) : new URLSearchParams()),
          useParams: () => ({}),
        };
      }

      // Canvas Confetti
      if (specifier === "canvas-confetti") {
        const confetti: any = () => Promise.resolve();
        confetti.create = () => confetti;
        confetti.reset = () => {};
        return { default: confetti, confetti };
      }

      // Cobe (3D Globe)
      if (specifier === "cobe") {
        return { default: createRealGlobe, createGlobe: createRealGlobe };
      }

      // Simplex Noise
      if (specifier.includes("simplex-noise")) {
        const createNoise2D = () => (_x: number, _y: number) => Math.random() * 2 - 1;
        const createNoise3D = () => (_x: number, _y: number, _z: number) => Math.random() * 2 - 1;
        return {
          createNoise2D,
          createNoise3D,
          SimplexNoise: class {
            noise2D = createNoise2D();
            noise3D = createNoise3D();
          },
          default: { createNoise2D, createNoise3D },
        };
      }

      // Animation & Parallax Shims (GSAP, ScrollTrigger, Lenis)
      if (specifier === "gsap" || specifier === "gsap/all" || specifier.startsWith("gsap/dist/gsap")) {
        const gsapShim = createDynamicGsap();
        return { ...gsapShim, default: gsapShim, gsap: gsapShim };
      }
      if (specifier === "@gsap/react" || specifier.includes("gsap/react")) {
        const useGSAP: any = (cb: any, dependencies?: any) => {
          React.useEffect(() => {
            if (typeof cb === "function") {
              try { cb(); } catch {}
            }
          }, Array.isArray(dependencies) ? dependencies : (dependencies?.dependencies || []));
          return {
            context: {},
            contextSafe: (fn: any) => (...args: any[]) => (typeof fn === "function" ? fn(...args) : undefined),
          };
        };
        return { useGSAP, default: useGSAP };
      }
      if (specifier.includes("fontsource") || specifier.endsWith(".css")) {
        return {};
      }
      if (
        specifier === "gsap/ScrollTrigger" ||
        specifier === "gsap/dist/ScrollTrigger"
      ) {
        const st = createDynamicScrollTrigger();
        return { ...st, default: st, ScrollTrigger: st };
      }
      if (specifier === "@studio-freight/lenis" || specifier === "lenis") {
        return DynamicLenisShim;
      }

      // Recharts dynamic mock
      if (specifier === "recharts" || specifier.startsWith("recharts/")) {
        const MockChartContainer = React.forwardRef<any, any>(({ children, className, height = 300, ...props }, ref) =>
          React.createElement("div", { ref, className: cn("w-full relative overflow-hidden", className), style: { minHeight: height }, ...props }, children)
        );
        const MockSvgElem = (tag: string) => React.forwardRef<any, any>(({ children, className, ...props }, ref) =>
          React.createElement(tag, { ref, className, ...props }, children)
        );
        return {
          ResponsiveContainer: MockChartContainer,
          AreaChart: MockChartContainer,
          Area: MockSvgElem("path"),
          BarChart: MockChartContainer,
          Bar: MockSvgElem("rect"),
          LineChart: MockChartContainer,
          Line: MockSvgElem("path"),
          PieChart: MockChartContainer,
          Pie: MockSvgElem("g"),
          Cell: MockSvgElem("circle"),
          XAxis: () => null,
          YAxis: () => null,
          CartesianGrid: () => null,
          Tooltip: () => null,
          Legend: () => null,
          default: MockChartContainer,
        };
      }

      // TanStack React Table
      if (specifier === "@tanstack/react-table" || specifier.includes("react-table")) {
        return {
          useReactTable: (config: any) => {
            const columns = (config?.columns || []).map((col: any) => ({
              id: col.id || col.accessorKey || "col",
              accessorFn: col.accessorFn || (() => col.accessorKey || ""),
              getCanHide: () => true,
              getIsVisible: () => true,
              toggleVisibility: () => {},
              ...col,
            }));
            const rows = (config?.data || []).map((original: any, index: number) => ({
              id: original?.id?.toString() || String(index),
              original,
              getIsSelected: () => false,
              toggleSelected: () => {},
              getVisibleCells: () => [],
            }));
            return {
              getAllColumns: () => columns,
              getHeaderGroups: () => [],
              getRowModel: () => ({ rows }),
              getFilteredRowModel: () => ({ rows }),
              getFilteredSelectedRowModel: () => ({ rows: [] }),
              getState: () => ({ pagination: { pageIndex: 0, pageSize: 10 } }),
              setPageSize: () => {},
              setPageIndex: () => {},
              previousPage: () => {},
              nextPage: () => {},
              getCanPreviousPage: () => false,
              getCanNextPage: () => false,
              getPageCount: () => 1,
              getIsAllPageRowsSelected: () => false,
              getIsSomePageRowsSelected: () => false,
              toggleAllPageRowsSelected: () => {},
            };
          },
          getCoreRowModel: () => () => ({ rows: [] }),
          getSortedRowModel: () => () => ({ rows: [] }),
          getFilteredRowModel: () => () => ({ rows: [] }),
          getPaginationRowModel: () => () => ({ rows: [] }),
          getFacetedRowModel: () => () => ({ rows: [] }),
          getFacetedUniqueValues: () => () => new Map(),
          flexRender: (c: any, p: any) => (typeof c === "function" ? c(p) : c || null),
        };
      }

      // DnD Kit & Modifiers & Utilities
      if (specifier === "@dnd-kit/modifiers") {
        return { restrictToVerticalAxis: () => {} };
      }
      if (specifier === "@dnd-kit/utilities") {
        return { CSS: { Transform: { toString: () => "" } } };
      }
      if (specifier.startsWith("@dnd-kit/")) {
        const DndProvider = ({ children }: any) => React.createElement("div", null, children);
        return {
          DndContext: DndProvider,
          closestCenter: () => {},
          useSensor: () => {},
          useSensors: () => [],
          PointerSensor: class {},
          MouseSensor: class {},
          TouchSensor: class {},
          KeyboardSensor: class {},
          SortableContext: DndProvider,
          useSortable: () => ({ attributes: {}, listeners: {}, setNodeRef: () => {}, transform: null, transition: null }),
          verticalListSortingStrategy: {},
          horizontalListSortingStrategy: {},
          arrayMove: (arr: any[], from: number, to: number) => {
            const copy = [...arr];
            const [item] = copy.splice(from, 1);
            copy.splice(to, 0, item);
            return copy;
          },
          restrictToVerticalAxis: () => {},
          CSS: { Transform: { toString: () => "" } },
          default: DndProvider,
        };
      }

      // Shared UI Primitives
      if (specifier === "@/components/ui/swap-ticket-field" || specifier.endsWith("/swap-ticket-field")) {
        return SwapTicketField;
      }
      if (specifier === "@/components/ui/inline-slider" || specifier.endsWith("/inline-slider")) {
        return InlineSliderModule;
      }
      if (specifier === "@/components/ui/swap-ticket-modal" || specifier.endsWith("/swap-ticket-modal")) {
        return SwapTicketModal;
      }
      if (specifier === "@/components/ui/amount-tip" || specifier.endsWith("/amount-tip")) {
        return AmountTip;
      }
      if (specifier === "@/components/ui/control-classes" || specifier.endsWith("/control-classes")) {
        return ControlClasses;
      }
      if (specifier === "@/components/ui/segmented-control" || specifier.endsWith("/segmented-control")) {
        return SegmentedControlModule;
      }
      if (specifier === "@/components/ui/chart-overlay" || specifier.endsWith("/chart-overlay")) {
        return ChartOverlay;
      }
      if (specifier === "@/components/ui/browser-window-tip" || specifier.endsWith("/browser-window-tip")) {
        return BrowserWindowTip;
      }
      if (specifier === "@/components/ui/popup-host" || specifier.endsWith("/popup-host")) {
        return PopupHost;
      }
      if (specifier === "@/components/ui/TokenIcon" || specifier.endsWith("/TokenIcon")) {
        return TokenIconModule;
      }
      if (specifier === "@/components/ui/use-width" || specifier.endsWith("/use-width")) {
        return UseWidthModule;
      }
      if (specifier === "@/components/ui/use-pointed" || specifier.endsWith("/use-pointed")) {
        return UsePointedModule;
      }
      if (specifier === "@/components/ui/market-heatmap-squarify" || specifier.endsWith("/market-heatmap-squarify")) {
        return MarketHeatmapSquarifyModule;
      }
      if (specifier === "@/components/ui/cutout-card" || specifier.endsWith("/cutout-card")) {
        return CutoutCardModule;
      }
      if (specifier === "@/components/ui/project-card-utils" || specifier.endsWith("/project-card-utils")) {
        return ProjectCardUtilsModule;
      }
      if (specifier === "@/components/ui/interactive-bento-gallery" || specifier.endsWith("/interactive-bento-gallery")) {
        return InteractiveBentoGalleryModule;
      }
      if (specifier === "@/components/ui/mac-os-dock" || specifier.endsWith("/mac-os-dock") || specifier.endsWith("/macos-dock")) {
        return MacOsDockModule;
      }
      if (specifier === "@/components/ui/product-rail-gallery" || specifier.endsWith("/product-rail-gallery")) {
        return ProductRailGalleryModule;
      }
      if (specifier === "metal-fx" || specifier.startsWith("metal-fx/")) {
        return MetalFxModule;
      }
      if (specifier === "three/examples/jsm/loaders/SVGLoader.js" || specifier.includes("SVGLoader")) {
        return { SVGLoader, default: SVGLoader };
      }

      // Built-in Hero-01 / Agency components
      if (specifier === "@/components/ui/hero-01-utils/header" || specifier.endsWith("/header")) {
        return { default: Header, Header };
      }
      if (specifier === "@/components/ui/hero-01-utils/hero" || specifier.endsWith("/hero")) {
        return { default: HeroSection, HeroSection };
      }
      if (specifier === "@/components/ui/hero-01-utils/brand-slider" || specifier.endsWith("/brand-slider")) {
        return { default: BrandSlider, BrandSlider };
      }
      if (specifier === "@/components/ui/hero-01" || specifier.endsWith("/hero-01")) {
        return { default: HeroOne, AgencyHeroSection: HeroOne, HeroOne };
      }

      // 1. Resolve compiled virtual modules in this bundle
      const baseName = specifier.split("/").pop()?.replace(/\.(tsx|ts|jsx|js|json)$/, "").toLowerCase() || "";
      if (modules[specifier]) return modules[specifier];
      if (modules[baseName]) return modules[baseName];
      for (const [modKey, modExports] of Object.entries(modules)) {
        const modBase = modKey.split("/").pop()?.replace(/\.(tsx|ts|jsx|js|json)$/, "").toLowerCase() || "";
        if (baseName && modBase === baseName) {
          return modExports;
        }
      }

      // 2. Check matching uncompiled file in files and compile on demand!
      const targetFile = files.find((f) => {
        const fBase = f.name.split("/").pop()?.replace(/\.(tsx|ts|jsx|js|json)$/, "").toLowerCase() || "";
        return fBase === baseName || f.name.toLowerCase() === specifier.toLowerCase();
      });
      if (targetFile && targetFile.content && !compilingSet.has(targetFile.name)) {
        if (targetFile.name.endsWith(".json")) {
          try {
            const parsed = JSON.parse(targetFile.content);
            const wrapped = { __esModule: true, default: parsed, ...(Array.isArray(parsed) ? {} : parsed) };
            modules[targetFile.name] = wrapped;
            modules[`./${targetFile.name}`] = wrapped;
            modules[baseName] = wrapped;
            return wrapped;
          } catch {
            return { default: [] };
          }
        }
        return compileFile(targetFile.content, targetFile.name);
      }

      // 3. Resolve from builtInUiModules (safely without mutating frozen Vite namespaces)
      const rawBase = specifier.split("/").pop()?.replace(/\.(tsx|ts|jsx|js)$/, "").toLowerCase() || "";
      for (const [modPath, modExp] of Object.entries(builtInUiModules)) {
        const modBase = modPath.split("/").pop()?.replace(/\.(tsx|ts|jsx|js)$/, "").toLowerCase() || "";
        if (rawBase && modBase === rawBase) {
          return modExp;
        }
      }

      // 4. Built-in authentic interactive shadcn/ui primitives
      if (/button$/i.test(baseName)) {
        return { Button, buttonVariants, default: Button };
      }
      if (/card$/i.test(baseName)) {
        return { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent, default: Card };
      }
      if (/input$/i.test(baseName)) {
        return { Input, default: Input };
      }
      if (/label$/i.test(baseName)) {
        return { Label, default: Label };
      }
      if (/badge$/i.test(baseName)) {
        return { Badge, badgeVariants, default: Badge };
      }
      if (/separator$/i.test(baseName)) {
        return { Separator, default: Separator };
      }
      if (/dialog$/i.test(baseName)) {
        return createDialogModule();
      }
      if (/dropdown-menu$|dropdown$/i.test(baseName)) {
        return createDropdownMenuModule();
      }
      if (/context-menu$/i.test(baseName)) {
        return createDropdownMenuModule();
      }
      if (/popover$/i.test(baseName)) {
        return createPopoverModule(false);
      }
      if (/hover-card$/i.test(baseName)) {
        return createPopoverModule(true);
      }
      if (/sheet$/i.test(baseName)) {
        return createSheetModule();
      }
      if (/drawer$/i.test(baseName)) {
        return createVaulShim();
      }
      if (/tabs$/i.test(baseName)) {
        return createRadixModuleShim("tabs");
      }
      if (/accordion$/i.test(baseName)) {
        return createRadixModuleShim("accordion");
      }
      if (/switch$/i.test(baseName)) {
        return createSwitchModule();
      }
      if (/checkbox$/i.test(baseName)) {
        return createCheckboxModule();
      }
      if (/sidebar$/i.test(baseName)) {
        return {
          Sidebar,
          SidebarProvider,
          SidebarHeader,
          SidebarContent,
          SidebarFooter,
          SidebarGroup,
          SidebarGroupLabel,
          SidebarGroupContent,
          SidebarMenu,
          SidebarMenuItem,
          SidebarMenuButton,
          SidebarMenuSub,
          SidebarMenuSubItem,
          SidebarMenuSubButton,
          SidebarRail,
          SidebarInset,
          SidebarTrigger,
          SidebarInput,
          SidebarMenuAction,
          SidebarMenuBadge,
          SidebarMenuSkeleton,
          useSidebar,
          default: Sidebar,
        };
      }
      if (/breadcrumb$/i.test(baseName)) {
        return {
          Breadcrumb,
          BreadcrumbList,
          BreadcrumbItem,
          BreadcrumbLink,
          BreadcrumbPage,
          BreadcrumbSeparator,
          default: Breadcrumb,
        };
      }
      if (/table$/i.test(baseName)) {
        return {
          Table,
          TableHeader,
          TableBody,
          TableFooter,
          TableHead,
          TableRow,
          TableCell,
          TableCaption,
          default: Table,
        };
      }
      if (/avatar$/i.test(baseName)) {
        return { Avatar, AvatarImage, AvatarFallback, default: Avatar };
      }
      if (/tooltip$/i.test(baseName)) {
        return { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider, default: Tooltip };
      }
      if (/collapsible$/i.test(baseName)) {
        return { Collapsible, CollapsibleTrigger, CollapsibleContent, default: Collapsible };
      }
      if (/skeleton$/i.test(baseName)) {
        return { Skeleton, default: Skeleton };
      }
      if (/chart$/i.test(baseName)) {
        return { ChartContainer, ChartTooltip, ChartTooltipContent, default: ChartContainer };
      }
      if (/use-mobile$/i.test(baseName) || specifier.includes("use-mobile")) {
        return {
          useIsMobile: () => false,
          default: () => false,
        };
      }
      if (/select$/i.test(baseName)) {
        const SelectContext = React.createContext<any>({});
        const Select = ({ children, onValueChange, defaultValue, value }: any) => {
          const [val, setVal] = React.useState(value || defaultValue || "");
          return React.createElement(SelectContext.Provider, { value: { value: val, setValue: (v: any) => { setVal(v); onValueChange?.(v); } } }, children);
        };
        const SelectTrigger = React.forwardRef<any, any>(({ className, children, ...props }, ref) =>
          React.createElement("button", { ref, type: "button", className: cn("flex h-9 w-full items-center justify-between rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50", className), ...props }, children)
        );
        const SelectValue = ({ placeholder }: any) => {
          const ctx = React.useContext(SelectContext);
          return React.createElement("span", null, ctx.value || placeholder || "");
        };
        const SelectContent = ({ children, className }: any) => React.createElement("div", { className: cn("relative z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md", className) }, children);
        const SelectItem = React.forwardRef<any, any>(({ className, children, value, ...props }, ref) => {
          const ctx = React.useContext(SelectContext);
          return React.createElement("div", {
            ref,
            onClick: () => ctx.setValue?.(value),
            className: cn("relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none hover:bg-accent hover:text-accent-foreground", className),
            ...props,
          }, children);
        });
        const SelectGroup = ({ children }: any) => React.createElement("div", null, children);
        const SelectLabel = ({ children }: any) => React.createElement("div", { className: "px-2 py-1.5 text-xs font-semibold" }, children);
        const SelectSeparator = () => React.createElement("div", { className: "-mx-1 my-1 h-px bg-muted" });
        return { Select, SelectTrigger, SelectValue, SelectContent, SelectItem, SelectGroup, SelectLabel, SelectSeparator, default: Select };
      }
      if (/toggle-group$|toggle$/i.test(baseName)) {
        const ToggleGroupContext = React.createContext<any>({});
        const ToggleGroup = ({ children, value, onValueChange, className }: any) => {
          const [val, setVal] = React.useState(value || "");
          return React.createElement(ToggleGroupContext.Provider, {
            value: {
              value: val,
              setValue: (v: any) => { setVal(v); onValueChange?.(v); }
            }
          }, React.createElement("div", { className: cn("flex items-center justify-center gap-1", className) }, children));
        };
        const ToggleGroupItem = React.forwardRef<any, any>(({ value, children, className, ...props }, ref) => {
          const ctx = React.useContext(ToggleGroupContext);
          const isSelected = ctx.value === value;
          return React.createElement("button", {
            ref,
            type: "button",
            onClick: () => ctx.setValue?.(value),
            className: cn("inline-flex items-center justify-center rounded-md text-xs font-medium transition-colors hover:bg-muted hover:text-muted-foreground focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 px-2.5 py-1", isSelected ? "bg-accent text-accent-foreground shadow-sm" : "bg-transparent", className),
            ...props,
          }, children);
        });
        return { ToggleGroup, ToggleGroupItem, Toggle: ToggleGroupItem, default: ToggleGroup };
      }

      // Check if matching any file in files on-demand
      if (
        specifier === "./components" ||
        specifier === "./component" ||
        specifier === "./components.tsx" ||
        specifier === "@/components/ui/components" ||
        specifier === "@/components/ui/component" ||
        specifier.includes("components")
      ) {
        if (modules["components.tsx"]) return modules["components.tsx"];
        if (modules["components"]) return modules["components"];
        const compFile = files.find((f) => /components?\.tsx?$/i.test(f.name));
        if (compFile && compFile.content && !compilingSet.has(compFile.name)) {
          return compileFile(compFile.content, compFile.name);
        }
        const firstKey = Object.keys(modules)[0];
        if (firstKey && modules[firstKey]) return modules[firstKey];
      }

      // Multi-file resolution: match specific file by name or base name (e.g. PinUI engine, helpers, or CSS)
      const specClean = specifier.replace(/^(\.\/|\@\/components\/(?:ui|pinui)\/|\@\/registry\/)/, "");
      const specBase = specClean.split("/").pop()?.replace(/\.(tsx|ts|jsx|js|css)$/i, "").toLowerCase();

      const matchedFile = files.find((f) => {
        const fName = (f.name || f.path || "").split("/").pop() || "";
        const fBase = fName.replace(/\.(tsx|ts|jsx|js|css)$/i, "").toLowerCase();
        return fBase === specBase || fName.toLowerCase() === specClean.toLowerCase();
      });

      if (matchedFile && matchedFile.content) {
        if (matchedFile.name.endsWith(".css")) {
          try {
            const styleId = `pinui-css-${matchedFile.name.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
            let el = document.getElementById(styleId);
            if (!el) {
              el = document.createElement("style");
              el.id = styleId;
              document.head.appendChild(el);
            }
            el.textContent = matchedFile.content;
          } catch {}
          return { default: {} };
        }
        if (modules[matchedFile.name]) return modules[matchedFile.name];
        if (!compilingSet.has(matchedFile.name)) {
          return compileFile(matchedFile.content, matchedFile.name);
        }
      }

      // Generic fallback: if importing from @/components/ui/*, @/registry/* or ./... that wasn't matched above,
      // map to the main component file so usage.tsx can import { AnyComponent } without crashing
      if (specifier.startsWith("@/components/ui/") || specifier.startsWith("@/registry/") || specifier.startsWith("./")) {
        const compFile =
          files.find((f) => /components?\.tsx?$/i.test(f.name)) ||
          files.find((f) => !/usage\.tsx?$/i.test(f.name)) ||
          files[0];
        if (compFile) {
          const norm = compFile.name.replace(/\.(tsx|ts|jsx|js)$/, "");
          if (modules[norm]) return modules[norm];
          if (modules[compFile.name]) return modules[compFile.name];
          if (compFile.content && !compilingSet.has(compFile.name)) {
            return compileFile(compFile.content, compFile.name);
          }
        }
      }

      return createSafeModuleProxy(specifier);
    };

    const compileFile = (code: string, fileName: string) => {
      compilingSet.add(fileName);

      let cleanCode = (code || "").trim();
      if (cleanCode.startsWith("```")) {
        const match = cleanCode.match(/^```(?:[a-zA-Z0-9_-]+)?\s*\n([\s\S]*?)\n```\s*$/);
        if (match) {
          cleanCode = match[1].trim();
        }
      }

      // 0. Handle CSS stylesheets directly without passing to Sucrase / JS parser
      if (fileName.endsWith(".css")) {
        try {
          if (typeof document !== "undefined") {
            const styleId = `pinui-css-${fileName.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
            let el = document.getElementById(styleId);
            if (!el) {
              el = document.createElement("style");
              el.id = styleId;
              document.head.appendChild(el);
            }
            el.textContent = cleanCode;
          }
        } catch {}
        const cssExp = { default: {} };
        modules[fileName] = cssExp;
        modules[`./${fileName}`] = cssExp;
        compilingSet.delete(fileName);
        return cssExp;
      }

      // 0b. Handle JSON data files
      if (fileName.endsWith(".json")) {
        let jsonExp: any = {};
        try {
          jsonExp = JSON.parse(cleanCode);
        } catch {}
        const mod = { default: jsonExp, ...jsonExp };
        modules[fileName] = mod;
        modules[`./${fileName}`] = mod;
        compilingSet.delete(fileName);
        return mod;
      }

      // 1. Detect React / TypeScript exports or imports vs standalone HTML
      const hasReactExports =
        /\bexport\s+(default|function|const|class)\b/.test(cleanCode) ||
        /\bimport\s+[\s\S]*?\s+from\s+['"][^'"]+['"]/.test(cleanCode);

      const isActualHtmlDoc =
        /^\s*(?:<!--[\s\S]*?-->\s*)*<!doctype\s+html/i.test(cleanCode) ||
        /^\s*(?:<!--[\s\S]*?-->\s*)*<html/i.test(cleanCode);

      const isHtml =
        !hasReactExports &&
        (isActualHtmlDoc || fileName.endsWith(".html") || fileName.endsWith(".htm"));

      if (isHtml) {
        const normalizedName = fileName.replace(/\.(html|htm|tsx|ts|jsx|js)$/, "");
        const HtmlRunnerComponent: React.FC = () => {
          return (
            <div className="relative w-full h-full min-h-[460px] rounded-xl overflow-hidden bg-[#08080a] flex items-center justify-center border border-white/[0.08] shadow-2xl">
              <iframe
                srcDoc={cleanCode}
                title={fileName}
                className="w-full h-full min-h-[460px] border-0 select-none bg-transparent"
                sandbox="allow-scripts allow-same-origin allow-forms allow-modals"
              />
            </div>
          );
        };

        const exp = { default: HtmlRunnerComponent, [normalizedName]: HtmlRunnerComponent };
        modules[normalizedName] = exp;
        modules[fileName] = exp;
        modules[`./${normalizedName}`] = exp;
        modules[`./${fileName}`] = exp;
        modules[`@/components/ui/${normalizedName}`] = exp;
        compilingSet.delete(fileName);
        return exp;
      }

      // 2. Detect prompt-only or markdown documentation files
      const isPromptOnly =
        /^\s*(?:#|You are|Build a|Add the|Determine the|To integrate)/i.test(cleanCode) &&
        !cleanCode.includes("export default") &&
        !cleanCode.includes("export function") &&
        !cleanCode.includes("export const");

      if (isPromptOnly) {
        const normalizedName = fileName.replace(/\.(html|htm|tsx|ts|jsx|js)$/, "");
        const PromptRunnerComponent: React.FC = () => {
          return (
            <div className="relative w-full h-full min-h-[360px] rounded-xl overflow-auto bg-[#0a0a0c] p-6 text-foreground/80 font-mono text-xs border border-white/[0.08] shadow-2xl leading-relaxed whitespace-pre-wrap select-text">
              {cleanCode}
            </div>
          );
        };

        const exp = { default: PromptRunnerComponent, [normalizedName]: PromptRunnerComponent };
        modules[normalizedName] = exp;
        modules[fileName] = exp;
        modules[`./${normalizedName}`] = exp;
        modules[`./${fileName}`] = exp;
        modules[`@/components/ui/${normalizedName}`] = exp;
        compilingSet.delete(fileName);
        return exp;
      }

      // 3. Strip any stray HTML comment headers from JSX/TSX
      let sanitizedCode = cleanCode.replace(/^\s*<!--[\s\S]*?-->/g, "");
      sanitizedCode = sanitizedCode.replace(/\bimport\s*\(/g, "/* dynamic-import */ require(");
      sanitizedCode = sanitizedCode.replace(/export\s+default\s+Component;?/g, "");

      // Normalize CSS variables arbitrary syntax, gradient utilities and animations
      sanitizedCode = sanitizedCode
        .replace(/\bsize-\(--([a-zA-Z0-9_-]+)\)/g, (_m, v) => `size-[var(--${v})]`)
        .replace(/\bw-\(--([a-zA-Z0-9_-]+)\)/g, (_m, v) => `w-[var(--${v})]`)
        .replace(/\bh-\(--([a-zA-Z0-9_-]+)\)/g, (_m, v) => `h-[var(--${v})]`)
        .replace(/\bleft-\(--([a-zA-Z0-9_-]+)\)/g, (_m, v) => `left-[var(--${v})]`)
        .replace(/\btop-\(--([a-zA-Z0-9_-]+)\)/g, (_m, v) => `top-[var(--${v})]`)
        .replace(/\bperspective-\(--([a-zA-Z0-9_-]+)\)/g, (_m, v) => `perspective-[var(--${v})]`)
        .replace(/\bbg-linear-to-b\b/g, "bg-gradient-to-b")
        .replace(/\bbg-linear-to-r\b/g, "bg-gradient-to-r")
        .replace(/\bmotion-safe:animate-/g, "animate-");

      if (sanitizedCode.includes("min(l, var(--ink-l, 1)) c h)")) {
        sanitizedCode = sanitizedCode.replace(
          /(?:export\s+)?const\s+(?:ink|textHue)\s*=\s*\([^)]*\)\s*=>\s*`oklch\(from\s+\$\{[^}]+\}\s+min\(l,\s*var\(--ink-l,\s*1\)\)\s+c\s+h\)`/g,
          `const ink = (val: any) => {
            if (typeof val === "number") return "color-mix(in srgb, var(--foreground) " + val + "%, transparent)";
            if (typeof val === "string") {
              if (/^\\d+%?$/.test(val.trim())) return "color-mix(in srgb, var(--foreground) " + parseInt(val, 10) + "%, transparent)";
              if (val.includes("[object") || val === "undefined" || val === "null") return "currentColor";
              return "oklch(from " + val + " min(l, var(--ink-l, 1)) c h)";
            }
            if (val && typeof val === "object") {
              if (typeof val.hue === "string") return ink(val.hue);
              if (typeof val.color === "string") return ink(val.color);
              if (typeof val.tone === "string") return ink(val.tone);
            }
            return "currentColor";
          };
          const textHue = ink;`
        );
      }

      let compiled = transform(sanitizedCode, {
        transforms: ["typescript", "jsx", "imports"],
        production: true,
        jsxRuntime: "classic",
      }).code;

      if (/^\s*import\s+/m.test(compiled)) {
        compiled = compiled
          .replace(
            /^\s*import\s+(?:(\s*\*\s+as\s+[\w$]+)|(?:\{([^}]+)\})|([\w$]+))\s+from\s+['"]([^'"]+)['"];?/gm,
            (_m, star, named, def, pkg) => {
              if (star) {
                const varName = star.replace(/\*\s+as\s+/, "").trim();
                return `var ${varName} = require("${pkg}");`;
              }
              if (def) {
                return `var ${def} = require("${pkg}").default || require("${pkg}");`;
              }
              if (named) {
                return `var { ${named} } = require("${pkg}");`;
              }
              return `require("${pkg}");`;
            }
          )
          .replace(/^\s*import\s+['"]([^'"]+)['"];?/gm, 'require("$1");');
      }

      if (/\bexport\s+default\s+/m.test(compiled)) {
        compiled = compiled.replace(/\bexport\s+default\s+/g, "exports.default = ");
      }

      // Eliminate duplicate __esModule definitions that cause "Cannot redefine property: __esModule"
      compiled = compiled
        .replace(/Object\.defineProperty\(\s*exports\s*,\s*["']__esModule["']\s*,\s*\{[^}]*\}\s*\);?/g, "")
        .replace(/exports\.__esModule\s*=\s*(?:true|!0);?/g, "");

      const moduleExports: any = {};
      try {
        Object.defineProperty(moduleExports, "__esModule", {
          value: true,
          configurable: true,
          writable: true,
          enumerable: false,
        });
      } catch {
        moduleExports.__esModule = true;
      }
      const localModule = { exports: moduleExports };
      const customRequire = (id: string) => {
        const pkg = getPackage(id);
        if (pkg && (typeof pkg === "object" || typeof pkg === "function")) {
          if (!("__esModule" in pkg)) {
            try {
              pkg.__esModule = true;
            } catch {
              return new Proxy(pkg, {
                get(target, prop, receiver) {
                  if (prop === "__esModule") return true;
                  return Reflect.get(target, prop, receiver);
                },
              });
            }
          }
        }
        return pkg;
      };

      const runner = new Function(
        "React",
        "ReactDOM",
        "require",
        "module",
        "exports",
        "cn",
        compiled
      );

      runner(React, ReactDOM, customRequire, localModule, moduleExports, cn);

      // Synthesize default export if not present but a valid component was exported
      if (!localModule.exports.default) {
        const candidateEntries = Object.entries(localModule.exports).filter(
          ([k, v]) => typeof v === "function" && /^[A-Z]/.test(k)
        );
        if (candidateEntries.length > 0) {
          localModule.exports.default = candidateEntries[0][1];
        }
      }

      // Create a resilient exports proxy so named imports like ClientTweetCard from tweet-card
      // or similar naming variations always resolve to an exported component
      const finalExports = new Proxy(localModule.exports, {
        get(target, prop, receiver) {
          if (prop in target) {
            return Reflect.get(target, prop, receiver);
          }
          if (typeof prop === "string" && /^[A-Z]/.test(prop)) {
            if (prop === "ClientTweetCard" && (target.MagicTweet || target.TweetCard || target.default)) {
              return target.MagicTweet || target.TweetCard || target.default;
            }
            if (target.default && typeof target.default === "function") {
              return target.default;
            }
            const candidate = Object.values(target).find((v) => typeof v === "function");
            if (candidate) return candidate;
          }
          return Reflect.get(target, prop, receiver);
        },
      });

      const normalizedName = fileName.replace(/\.(tsx|ts|jsx|js)$/, "");
      modules[normalizedName] = finalExports;
      modules[fileName] = finalExports;
      modules[`./${normalizedName}`] = finalExports;
      modules[`./${fileName}`] = finalExports;
      modules[`@/components/ui/${normalizedName}`] = finalExports;
      modules[`@/components/ui/${fileName}`] = finalExports;
      modules[`@/components/pinui/${normalizedName}`] = finalExports;
      modules[`@/components/pinui/${fileName}`] = finalExports;
      modules[`@/components/${normalizedName}`] = finalExports;
      modules[`@/components/${fileName}`] = finalExports;
      modules[`@/${normalizedName}`] = finalExports;

      compilingSet.delete(fileName);
      return finalExports;
    };

    // Compile all files: sort so component definitions and helpers compile BEFORE usage/demo/page
    const sortedFilesToCompile = [...files].sort((a, b) => {
      const isAUsage = /usage|demo|preview|page/i.test(a.name);
      const isBUsage = /usage|demo|preview|page/i.test(b.name);
      if (isAUsage && !isBUsage) return 1;
      if (!isAUsage && isBUsage) return -1;
      return 0;
    });

    for (const file of sortedFilesToCompile) {
      if (file.content?.trim() && !modules[file.name]) {
        compileFile(file.content, file.name);
      }
    }

    const pickBestComponent = (modExp: any, fileBase: string): React.ComponentType<any> | null => {
      if (!modExp) return null;

      const isPascalCaseComponent = (fn: any): boolean => {
        if (typeof fn !== "function" && !(typeof fn === "object" && fn !== null && (fn.$$typeof || fn.render))) {
          return false;
        }
        const name = fn.displayName || fn.name || "";
        if (name === "default" || name === "_default" || name === "") return true;
        if (name && !/^[A-Z]/.test(name)) return false;
        if (/^(use|ink|textHue|rowWash|num|price|signed|toHost|host|scrim)/.test(name)) return false;
        return true;
      };

      if (modExp.default) {
        if (isPascalCaseComponent(modExp.default)) return modExp.default;
        if (modExp.default && typeof modExp.default === "object" && isPascalCaseComponent(modExp.default.default)) {
          return modExp.default.default;
        }
        if (typeof modExp.default === "function") return modExp.default;
      }

      if (typeof modExp === "object") {
        const cleanBase = fileBase.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();

        const candidates: [string, any][] = Object.entries(modExp).filter(([k, v]) => {
          return (
            typeof v === "function" &&
            /^[A-Z]/.test(k) &&
            !k.startsWith("use") &&
            k !== "Fragment" &&
            isPascalCaseComponent(v)
          );
        });

        const exact = candidates.find(
          ([k]) => k.replace(/[^a-zA-Z0-9]/g, "").toLowerCase() === cleanBase
        );
        if (exact) return exact[1];

        const partial = candidates.find(([k]) => {
          const cleanK = k.toLowerCase();
          return cleanK.includes(cleanBase) || cleanBase.includes(cleanK);
        });
        if (partial) return partial[1];

        const demoCandidate = candidates.find(([k]) => /demo|set|showcase|preview|usage|page/i.test(k));
        if (demoCandidate) return demoCandidate[1];

        if (candidates.length > 0) {
          return candidates[candidates.length - 1][1];
        }
      }
      return null;
    };

    let TargetComponent: React.ComponentType<any> | null = null;
    const usageFile = files.find((f) => /usage|demo|preview|page/i.test(f.name));
    if (usageFile && modules[usageFile.name]) {
      TargetComponent = pickBestComponent(modules[usageFile.name], usageFile.name);
    }

    if (!TargetComponent) {
      const sortedFiles = [...files].sort((a, b) => {
        const isAHelper = /tip|util|classes|host|type|sub/i.test(a.name);
        const isBHelper = /tip|util|classes|host|type|sub/i.test(b.name);
        if (isAHelper && !isBHelper) return 1;
        if (!isAHelper && isBHelper) return -1;
        return 0;
      });

      for (const file of sortedFiles) {
        const modExp = modules[file.name] || modules[file.name.replace(/\.(tsx|ts|jsx|js)$/, "")];
        TargetComponent = pickBestComponent(modExp, file.name);
        if (TargetComponent) break;
      }
    }

    if (TargetComponent && typeof TargetComponent === "object" && (TargetComponent as any).default) {
      TargetComponent = (TargetComponent as any).default;
    }

    if (!TargetComponent) {
      throw new Error(
        "No valid React component found in exports of provided files. Ensure at least one file has 'export default function ...' or 'export function ...'."
      );
    }

    return { success: true, Component: TargetComponent };
  } catch (err: any) {
    return { success: false, error: err?.message || "Failed to compile component.", errorStack: err?.stack };
  }
}

export function testRenderComponent(Component: React.ComponentType<any>): {
  success: boolean;
  error?: string;
  errorStack?: string;
} {
  if (typeof document === "undefined") {
    return { success: true };
  }

  const container = document.createElement("div");
  container.setAttribute(
    "style",
    "display:none;position:absolute;left:-9999px;top:-9999px;opacity:0;pointer-events:none;"
  );
  document.body.appendChild(container);

  let capturedError: any = null;
  let root: any = null;

  class SilentBoundary extends React.Component<
    { children: React.ReactNode },
    { hasError: boolean }
  > {
    state = { hasError: false };
    static getDerivedStateFromError() {
      return { hasError: true };
    }
    componentDidCatch(err: any) {
      if (!capturedError) capturedError = err;
    }
    render() {
      if (this.state.hasError) return null;
      return this.props.children;
    }
  }

  try {
    root = createRoot(container);
    // Flush synchronous render pass 1 (initial mount)
    flushSync(() => {
      root.render(
        React.createElement(
          SilentBoundary,
          null,
          React.createElement(Component)
        )
      );
    });

    // Flush synchronous render pass 2 (re-render test to detect hook count/ordering mismatches!)
    if (!capturedError) {
      flushSync(() => {
        root.render(
          React.createElement(
            SilentBoundary,
            null,
            React.createElement(Component)
          )
        );
      });
    }
  } catch (err: any) {
    if (!capturedError) capturedError = err;
  } finally {
    try {
      if (root) {
        root.unmount();
      }
    } catch {}
    try {
      if (container.parentNode) {
        container.parentNode.removeChild(container);
      }
    } catch {}
  }

  if (capturedError) {
    const msg = capturedError?.message || String(capturedError);
    return {
      success: false,
      error: msg,
      errorStack: capturedError?.stack,
    };
  }

  return { success: true };
}

export function validateComponentBundle(files: ComponentFile[]): {
  success: boolean;
  Component?: React.ComponentType<any>;
  error?: string;
  errorStack?: string;
} {
  const compResult = compileComponentBundle(files);
  if (!compResult.success || !compResult.Component) {
    return compResult;
  }

  const renderResult = testRenderComponent(compResult.Component);
  if (!renderResult.success) {
    return {
      success: false,
      Component: compResult.Component,
      error: `Runtime Render Error: ${renderResult.error}`,
      errorStack: renderResult.errorStack,
    };
  }

  return compResult;
}

export function DynamicComponentRunner({
  files,
  isLightMode = false,
  onRetry,
  onRequestRepair,
  fallbackComponent,
}: DynamicRunnerProps) {
  const [Component, setComponent] = React.useState<React.ComponentType<any> | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [errorStack, setErrorStack] = React.useState<string | undefined>(undefined);
  const [compiling, setCompiling] = React.useState(true);

  const compileAndExecute = () => {
    setCompiling(true);
    setError(null);
    setErrorStack(undefined);

    const result = compileComponentBundle(files);
    if (result.success && result.Component) {
      setComponent(() => result.Component ?? null);
      setCompiling(false);
    } else {
      setError(result.error || "Compilation failed.");
      setErrorStack(result.errorStack);
      setCompiling(false);
    }
  };

  React.useEffect(() => {
    compileAndExecute();
  }, [files]);

  const filesHash = React.useMemo(() => {
    return files.map((f) => `${f.name}:${f.content?.length || 0}`).join(";");
  }, [files]);

  if (compiling) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-foreground/50 font-mono text-xs">
        <div className="h-5 w-5 rounded-full border-2 border-foreground/20 border-t-foreground animate-spin mb-3" />
        <span>Compiling canonical components.tsx & usage.tsx…</span>
      </div>
    );
  }

  if (error) {
    if (fallbackComponent && !onRequestRepair) {
      return <>{fallbackComponent}</>;
    }
    return (
      <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-6 text-xs font-mono text-rose-400 max-w-xl mx-auto my-4 shadow-xl">
        <div className="font-bold mb-2 flex items-center justify-between text-rose-300">
          <span className="flex items-center gap-2">
            <span>⚠ Compilation / Resolution Error</span>
          </span>
          <div className="flex items-center gap-2">
            {onRequestRepair && (
              <button
                type="button"
                onClick={() => onRequestRepair({ message: error, stack: errorStack })}
                className="px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-500/40 font-sans text-xs font-semibold cursor-pointer transition-colors"
              >
                ✦ Repair with AI
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                if (onRetry) onRetry();
                else compileAndExecute();
              }}
              className="px-2.5 py-1 rounded-lg bg-foreground/10 hover:bg-foreground/20 text-foreground font-sans text-xs cursor-pointer transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
        <p className="leading-relaxed whitespace-pre-wrap">{error}</p>
      </div>
    );
  }

  if (!Component) {
    return (
      <div className="text-xs text-foreground/40 font-mono p-6 text-center">
        No component rendered.
      </div>
    );
  }

  return (
    <DynamicErrorBoundary
      key={filesHash}
      fallback={(runtimeErr, reset) => (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-6 text-xs font-mono text-amber-300 max-w-xl mx-auto my-4 shadow-xl">
          <div className="font-bold mb-2 flex items-center justify-between text-amber-200">
            <span>⚠ Runtime Render Error</span>
            <div className="flex items-center gap-2">
              {onRequestRepair && (
                <button
                  type="button"
                  onClick={() =>
                    onRequestRepair({ message: runtimeErr.message, stack: runtimeErr.stack })
                  }
                  className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/40 font-sans text-xs font-semibold cursor-pointer transition-colors"
                >
                  ✦ Repair with AI
                </button>
              )}
              <button
                type="button"
                onClick={reset}
                className="px-2.5 py-1 rounded-lg bg-foreground/10 hover:bg-foreground/20 text-foreground font-sans text-xs cursor-pointer transition-colors"
              >
                Reset
              </button>
            </div>
          </div>
          <p className="leading-relaxed whitespace-pre-wrap">{runtimeErr.message}</p>
          {runtimeErr.stack && (
            <pre className="mt-2 text-[10px] text-amber-200/70 overflow-x-auto whitespace-pre-wrap max-h-48 overflow-y-auto">{runtimeErr.stack}</pre>
          )}
        </div>
      )}
    >
      <React.Suspense fallback={<div className="p-8 text-center text-xs">Loading…</div>}>
        <Component />
      </React.Suspense>
    </DynamicErrorBoundary>
  );
}
