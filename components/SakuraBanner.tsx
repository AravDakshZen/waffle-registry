import React from "react";

export function SakuraBanner({
  className = "",
  variant = "default",
  subtitle,
  badge,
}: {
  className?: string;
  variant?: "free" | "pro" | "lifetime" | "generator" | "default";
  subtitle?: string;
  badge?: string;
}) {
  // Theme gradients based on card tier
  const bgGradient =
    variant === "pro"
      ? "radial-gradient(ellipse at 50% 35%, #22140a 0%, #110904 65%, #080402 100%)"
      : variant === "lifetime"
        ? "radial-gradient(ellipse at 50% 35%, #24112e 0%, #120718 65%, #08030b 100%)"
        : variant === "generator"
          ? "radial-gradient(ellipse at 50% 35%, #0e1b2c 0%, #070d17 65%, #03060a 100%)"
          : variant === "free"
            ? "radial-gradient(ellipse at 50% 35%, #161522 0%, #0a0a10 65%, #040406 100%)"
            : "radial-gradient(ellipse at 50% 35%, #1d1226 0%, #0c0814 65%, #05040a 100%)";

  const ambientColor1 =
    variant === "pro"
      ? "rgba(251, 191, 36, 0.28)" // warm gold
      : variant === "lifetime"
        ? "rgba(217, 70, 239, 0.35)" // fuchsia
        : variant === "generator"
          ? "rgba(56, 189, 248, 0.32)" // sky blue
          : "rgba(244, 114, 182, 0.35)"; // rose sakura

  const ambientColor2 =
    variant === "pro"
      ? "rgba(245, 158, 11, 0.22)"
      : variant === "lifetime"
        ? "rgba(168, 85, 247, 0.3)"
        : variant === "generator"
          ? "rgba(99, 102, 241, 0.25)"
          : "rgba(168, 85, 247, 0.25)";

  const supGlow =
    variant === "pro"
      ? "text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.7)]"
      : variant === "lifetime"
        ? "text-fuchsia-300 drop-shadow-[0_0_8px_rgba(217,70,239,0.7)]"
        : variant === "generator"
          ? "text-cyan-300 drop-shadow-[0_0_8px_rgba(56,189,248,0.7)]"
          : "text-pink-300 drop-shadow-[0_0_8px_rgba(244,114,182,0.6)]";

  return (
    <div
      className={`relative w-full h-full aspect-[2/1] overflow-hidden rounded-[22px] select-none flex flex-col items-center justify-center ${className}`}
      style={{
        background: bgGradient,
      }}
    >
      {/* Background ambient lighting */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45 mix-blend-screen"
        style={{
          background: `radial-gradient(circle at 80% 20%, ${ambientColor1} 0%, transparent 60%)`,
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-30 mix-blend-screen"
        style={{
          background: `radial-gradient(circle at 20% 80%, ${ambientColor2} 0%, transparent 60%)`,
        }}
      />

      {/* Sakura Petals & Branches SVG */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 400 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={`sakura1-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF1F2" />
            <stop offset="50%" stopColor="#F472B6" />
            <stop offset="100%" stopColor="#DB2777" />
          </linearGradient>
          <linearGradient id={`sakura2-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#FDA4AF" />
            <stop offset="100%" stopColor="#E11D48" />
          </linearGradient>
          <linearGradient id={`sakuraStem-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#583E58" />
            <stop offset="100%" stopColor="#221627" />
          </linearGradient>
        </defs>

        {/* Top-Right Branch */}
        <path
          d="M410 8 Q335 30 285 18 T195 32"
          stroke={`url(#sakuraStem-${variant})`}
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.8"
        />
        <path
          d="M320 25 Q290 55 260 48"
          stroke={`url(#sakuraStem-${variant})`}
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.75"
        />
        <path
          d="M250 22 Q220 12 195 18"
          stroke={`url(#sakuraStem-${variant})`}
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Bottom-Left Branch */}
        <path
          d="M-10 192 Q65 162 115 178 T195 165"
          stroke={`url(#sakuraStem-${variant})`}
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.75"
        />
        <path
          d="M75 174 Q105 142 135 150"
          stroke={`url(#sakuraStem-${variant})`}
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Cherry Blossom Clusters (Top-Right) */}
        <g transform="translate(285, 18) scale(0.95)">
          <path d="M0 0 C-4 -12 4 -12 0 0" fill={`url(#sakura1-${variant})`} opacity="0.95" />
          <path d="M0 0 C-12 -4 -12 4 0 0" fill={`url(#sakura1-${variant})`} opacity="0.95" />
          <path d="M0 0 C-4 12 4 12 0 0" fill={`url(#sakura1-${variant})`} opacity="0.95" />
          <path d="M0 0 C12 -4 12 4 0 0" fill={`url(#sakura1-${variant})`} opacity="0.95" />
          <circle cx="0" cy="0" r="2.2" fill="#FDE047" />
        </g>
        <g transform="translate(260, 48) scale(0.75)">
          <path d="M0 0 C-4 -12 4 -12 0 0" fill={`url(#sakura2-${variant})`} opacity="0.9" />
          <path d="M0 0 C-12 -4 -12 4 0 0" fill={`url(#sakura2-${variant})`} opacity="0.9" />
          <path d="M0 0 C-4 12 4 12 0 0" fill={`url(#sakura2-${variant})`} opacity="0.9" />
          <path d="M0 0 C12 -4 12 4 0 0" fill={`url(#sakura2-${variant})`} opacity="0.9" />
          <circle cx="0" cy="0" r="1.8" fill="#FDE047" />
        </g>
        <g transform="translate(340, 26) scale(1.15)">
          <path d="M0 0 C-5 -14 5 -14 0 0" fill={`url(#sakura1-${variant})`} opacity="0.95" />
          <path d="M0 0 C-14 -5 -14 5 0 0" fill={`url(#sakura1-${variant})`} opacity="0.95" />
          <path d="M0 0 C-5 14 5 14 0 0" fill={`url(#sakura1-${variant})`} opacity="0.95" />
          <path d="M0 0 C14 -5 14 5 0 0" fill={`url(#sakura1-${variant})`} opacity="0.95" />
          <circle cx="0" cy="0" r="2.5" fill="#FDE047" />
        </g>
        <g transform="translate(200, 32) scale(0.65)">
          <path d="M0 0 C-4 -12 4 -12 0 0" fill={`url(#sakura2-${variant})`} opacity="0.85" />
          <path d="M0 0 C-12 -4 -12 4 0 0" fill={`url(#sakura2-${variant})`} opacity="0.85" />
          <path d="M0 0 C-4 12 4 12 0 0" fill={`url(#sakura2-${variant})`} opacity="0.85" />
          <path d="M0 0 C12 -4 12 4 0 0" fill={`url(#sakura2-${variant})`} opacity="0.85" />
          <circle cx="0" cy="0" r="1.5" fill="#FDE047" />
        </g>

        {/* Cherry Blossom Clusters (Bottom-Left) */}
        <g transform="translate(115, 178) scale(0.95)">
          <path d="M0 0 C-4 -12 4 -12 0 0" fill={`url(#sakura1-${variant})`} opacity="0.95" />
          <path d="M0 0 C-12 -4 -12 4 0 0" fill={`url(#sakura1-${variant})`} opacity="0.95" />
          <path d="M0 0 C-4 12 4 12 0 0" fill={`url(#sakura1-${variant})`} opacity="0.95" />
          <path d="M0 0 C12 -4 12 4 0 0" fill={`url(#sakura1-${variant})`} opacity="0.95" />
          <circle cx="0" cy="0" r="2" fill="#FDE047" />
        </g>
        <g transform="translate(135, 150) scale(0.8)">
          <path d="M0 0 C-4 -12 4 -12 0 0" fill={`url(#sakura2-${variant})`} opacity="0.9" />
          <path d="M0 0 C-12 -4 -12 4 0 0" fill={`url(#sakura2-${variant})`} opacity="0.9" />
          <path d="M0 0 C-4 12 4 12 0 0" fill={`url(#sakura2-${variant})`} opacity="0.9" />
          <path d="M0 0 C12 -4 12 4 0 0" fill={`url(#sakura2-${variant})`} opacity="0.9" />
          <circle cx="0" cy="0" r="1.8" fill="#FDE047" />
        </g>

        {/* Floating Petals Drifting in Wind */}
        <path d="M60 45 C55 35 70 38 60 45" fill={`url(#sakura1-${variant})`} opacity="0.75" transform="rotate(25 60 45)" />
        <path d="M140 68 C135 60 148 63 140 68" fill={`url(#sakura2-${variant})`} opacity="0.8" transform="rotate(-40 140 68)" />
        <path d="M180 112 C175 104 188 107 180 112" fill={`url(#sakura1-${variant})`} opacity="0.6" transform="rotate(15 180 112)" />
        <path d="M235 142 C230 132 245 135 235 142" fill={`url(#sakura2-${variant})`} opacity="0.75" transform="rotate(60 235 142)" />
        <path d="M325 158 C320 150 333 153 325 158" fill={`url(#sakura1-${variant})`} opacity="0.65" transform="rotate(-15 325 158)" />
        <path d="M370 118 C365 110 378 113 370 118" fill={`url(#sakura2-${variant})`} opacity="0.65" transform="rotate(45 370 118)" />
      </svg>

      {/* Central Typography: clean, modern waffle with elegant superscript UI */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <div className="flex items-baseline">
          <span
            className="text-3xl md:text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_14px_rgba(244,114,182,0.45)]"
            style={{ letterSpacing: "-0.04em" }}
          >
            waffle
          </span>
          <sup className={`ml-1 text-[13px] md:text-[14px] font-bold ${supGlow}`}>
            UI
          </sup>
        </div>
        {subtitle && (
          <span className="mt-1 font-mono text-[11px] font-semibold tracking-wider uppercase text-white/70">
            {subtitle}
          </span>
        )}
      </div>

      {/* Subtle bottom gradient veil */}
      <div className="absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
    </div>
  );
}
