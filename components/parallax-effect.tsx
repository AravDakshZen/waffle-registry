"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { Sparkles, Compass, Eye, Layers } from "lucide-react";

export interface ParallaxLayer {
  id: string;
  depth: number;
  image?: string;
  label?: string;
  speed: number;
}

export function ParallaxComponent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Mouse tilt physics with spring damping
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 120 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Layer offsets derived from smooth mouse motion
  const bgX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const bgY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const midX = useTransform(smoothX, [-0.5, 0.5], [-25, 25]);
  const midY = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);

  const textX = useTransform(smoothX, [-0.5, 0.5], [-35, 35]);
  const textY = useTransform(smoothY, [-0.5, 0.5], [-28, 28]);

  const fgX = useTransform(smoothX, [-0.5, 0.5], [-55, 55]);
  const fgY = useTransform(smoothY, [-0.5, 0.5], [-40, 40]);

  const cachedRectRef = useRef<DOMRect | null>(null);
  const rafMoveRef = useRef<number | null>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (containerRef.current) {
      cachedRectRef.current = containerRef.current.getBoundingClientRect();
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (rafMoveRef.current !== null) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    rafMoveRef.current = requestAnimationFrame(() => {
      rafMoveRef.current = null;
      let rect = cachedRectRef.current;
      if (!rect && containerRef.current) {
        rect = containerRef.current.getBoundingClientRect();
        cachedRectRef.current = rect;
      }
      if (!rect) return;
      const x = (clientX - rect.left) / rect.width - 0.5;
      const y = (clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    cachedRectRef.current = null;
    if (rafMoveRef.current !== null) {
      cancelAnimationFrame(rafMoveRef.current);
      rafMoveRef.current = null;
    }
    mouseX.set(0);
    mouseY.set(0);
  };

  // Scroll listener with RAF throttling to eliminate layout thrashing
  useEffect(() => {
    let rafScroll: number | null = null;
    const handleScroll = () => {
      if (rafScroll !== null) return;
      rafScroll = requestAnimationFrame(() => {
        rafScroll = null;
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        cachedRectRef.current = rect;
        const windowHeight = window.innerHeight;
        const progress = Math.max(0, Math.min(1, (windowHeight - rect.top) / (windowHeight + rect.height)));
        setScrollProgress(progress);
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafScroll !== null) cancelAnimationFrame(rafScroll);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-4xl mx-auto rounded-3xl border border-white/10 bg-[#08080a] overflow-hidden select-none shadow-2xl transition-all duration-300"
      style={{ height: "480px" }}
    >
      {/* Background Gradients & Atmosphere */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none opacity-60" />
      <div className="absolute -top-32 -left-32 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-cyan-600/15 rounded-full blur-3xl pointer-events-none" />

      {/* Layer 1: Distant Background Stars & Grid */}
      <motion.div
        style={{ x: bgX, y: bgY }}
        className="absolute inset-[-40px] pointer-events-none flex items-center justify-center"
      >
        <div
          className="w-full h-full opacity-20"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
      </motion.div>

      {/* Layer 2: Deep Horizon Graphic / Mountain Silhouette */}
      <motion.div
        style={{
          x: midX,
          y: useTransform(midY, (v) => v + (scrollProgress - 0.5) * 30),
        }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <img
          src="https://cdn.21st.dev/assets/mirror/a4/a43f4eae3459c461345ee676f12d6e1ddca65e8a5279a5af00d475b17ff83aea.webp"
          alt="Parallax Horizon"
          className="w-full h-full object-cover opacity-60 scale-105 filter saturate-150"
          onError={(e) => {
            (e.target as HTMLElement).style.display = "none";
          }}
        />
      </motion.div>

      {/* Layer 3: Dynamic Multi-Layer Midground Landscape */}
      <motion.div
        style={{
          x: midX,
          y: useTransform(midY, (v) => v + (scrollProgress - 0.5) * 15),
        }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <img
          src="https://cdn.21st.dev/assets/mirror/50/50ca6a0d36d2780bfcb469d6db7eaec0be7e0d2961ba69a63d2a1473b040338d.webp"
          alt="Parallax Midground"
          className="w-full h-full object-cover scale-110 opacity-70"
          onError={(e) => {
            (e.target as HTMLElement).style.display = "none";
          }}
        />
      </motion.div>

      {/* Layer 4: Bold Typography with 3D Depth */}
      <motion.div
        style={{
          x: textX,
          y: textY,
        }}
        className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none"
      >
        <span className="text-[11px] font-mono tracking-[0.3em] uppercase text-white/50 mb-2">
          Depth Exploration
        </span>
        <h2 className="text-6xl md:text-7xl font-black uppercase tracking-tighter text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.9)]">
          Parallax
        </h2>
        <div className="flex items-center gap-2 mt-3 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs text-white/80 font-mono">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>Interactive 3D Multi-Layer</span>
        </div>
      </motion.div>

      {/* Layer 5: Foreground Silhouette & Particles */}
      <motion.div
        style={{
          x: fgX,
          y: useTransform(fgY, (v) => v - (scrollProgress - 0.5) * 45),
        }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
      >
        <img
          src="https://cdn.21st.dev/assets/mirror/e1/e1c8137b5f971c3b3ec1a0f9e79b9c17018767005f844a10082b890472afecfb.webp"
          alt="Parallax Foreground"
          className="w-full h-full object-cover scale-115 opacity-85"
          onError={(e) => {
            (e.target as HTMLElement).style.display = "none";
          }}
        />
      </motion.div>

      {/* Bottom Vignette Gradient */}
      <div className="absolute bottom-0 inset-x-0 h-36 bg-gradient-to-t from-[#08080a] via-[#08080a]/60 to-transparent pointer-events-none z-30" />

      {/* Interactive Controls Overlay Pill */}
      <div className="absolute top-4 right-4 z-40 flex items-center gap-2">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/15 text-[11px] font-mono text-white/80">
          <Compass className={`w-3.5 h-3.5 text-cyan-400 ${isHovered ? "animate-spin" : ""}`} />
          <span>{isHovered ? "Tracking Pointer" : "Hover to Tilt"}</span>
        </div>
      </div>

      {/* Info Badge Bottom Left */}
      <div className="absolute bottom-4 left-4 z-40 flex items-center gap-2 text-[11px] font-mono text-white/50">
        <Layers className="w-3.5 h-3.5 text-white/40" />
        <span>4 Active Depth Planes</span>
      </div>
    </div>
  );
}

export const ParallaxEffect = ParallaxComponent;
export default ParallaxComponent;

