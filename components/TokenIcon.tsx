import React from "react";

export function TokenIcon({ symbol, size = 26 }: { symbol: string; size?: number }) {
  const s = symbol.toUpperCase();

  if (s === "BTC" || s === "BITCOIN") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className="shrink-0">
        <circle cx="16" cy="16" r="16" fill="#F7931A" />
        <path
          d="M23.189 14.02c.314-2.096-1.283-3.223-3.465-3.975l.708-2.84-1.728-.43-.69 2.765c-.454-.114-.92-.22-1.385-.326l.695-2.783L15.596 6l-.708 2.839c-.376-.086-.745-.17-1.103-.258l.002-.007-2.384-.595-.46 1.846s1.283.294 1.256.312c.7.175.826.638.805 1.006l-.806 3.235c.048.012.11.03.18.057l-.183-.045-1.13 4.532c-.086.212-.303.531-.793.41.018.025-1.256-.314-1.256-.314l-.858 1.978 2.25.561c.418.105.828.215 1.231.318l-.715 2.872 1.727.43.708-2.84c.472.127.93.245 1.378.357l-.706 2.828 1.728.432.715-2.866c2.948.558 5.164.333 6.097-2.333.752-2.146-.037-3.385-1.588-4.192 1.13-.26 1.98-1.003 2.207-2.538zm-3.95 5.537c-.535 2.146-4.148.986-5.318.695l.949-3.803c1.17.292 4.928.872 4.369 3.108zm.535-5.569c-.487 1.953-3.495.96-4.47.717l.86-3.45c.975.243 4.118.697 3.61 2.733z"
          fill="#FFF"
        />
      </svg>
    );
  }

  if (s === "ETH" || s === "ETHEREUM") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className="shrink-0">
        <circle cx="16" cy="16" r="16" fill="#627EEA" />
        <g fill="#FFF" fillRule="nonzero">
          <path fillOpacity="0.6" d="M16.498 4v8.87l7.497 3.35z" />
          <path d="M16.498 4L9 16.22l7.498-3.35z" />
          <path fillOpacity="0.6" d="M16.498 21.968v6.027L24 17.616z" />
          <path d="M16.498 27.995v-6.028L9 17.616z" />
          <path fillOpacity="0.2" d="M16.498 20.573l7.497-4.353-7.497-3.348z" />
          <path fillOpacity="0.6" d="M9 16.22l7.498 4.353v-7.701z" />
        </g>
      </svg>
    );
  }

  if (s === "SOL" || s === "SOLANA") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className="shrink-0">
        <defs>
          <linearGradient id="sol-g1" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#00FFA3" />
            <stop offset="100%" stopColor="#DC1FFF" />
          </linearGradient>
        </defs>
        <circle cx="16" cy="16" r="16" fill="#000" />
        <path
          d="M9.8 20.9h12.4a.5.5 0 0 0 .4-.2l2.6-3.4a.5.5 0 0 0-.4-.8H12.4a.5.5 0 0 0-.4.2l-2.6 3.4a.5.5 0 0 0 .4.8zm2.6-6.2h12.4a.5.5 0 0 0 .4-.8l-2.6-3.4a.5.5 0 0 0-.4-.2H9.8a.5.5 0 0 0-.4.8l2.6 3.4a.5.5 0 0 0 .4.2zm-2.6 1.7h12.4a.5.5 0 0 0 .4-.2l2.6-3.4a.5.5 0 0 0-.4-.8H12.4a.5.5 0 0 0-.4.2l-2.6 3.4a.5.5 0 0 0 .4.8z"
          fill="url(#sol-g1)"
        />
      </svg>
    );
  }

  if (s === "BNB") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className="shrink-0">
        <circle cx="16" cy="16" r="16" fill="#F3BA2F" />
        <path
          d="M16 7.5l-3.3 3.3 1.9 1.9L16 11.3l1.4 1.4 1.9-1.9L16 7.5zm-5.2 5.2l-1.9 1.9 3.3 3.3-1.4 1.4-1.9-1.9L7.5 16l3.3-3.3zm10.4 0l1.4 1.4-3.3 3.3 1.9 1.9 1.4-1.4 1.9 1.9-3.3 3.3-3.3-3.3 1.9-1.9 1.4 1.4zM16 13.8l2.2 2.2-2.2 2.2-2.2-2.2 2.2-2.2zm0 6.9l-1.4-1.4-1.9 1.9 3.3 3.3 3.3-3.3-1.9-1.9-1.4 1.4z"
          fill="#FFF"
        />
      </svg>
    );
  }

  if (s === "USDC" || s === "USD COIN") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className="shrink-0">
        <circle cx="16" cy="16" r="16" fill="#2775CA" />
        <path
          d="M16 6.5C10.75 6.5 6.5 10.75 6.5 16s4.25 9.5 9.5 9.5 9.5-4.25 9.5-9.5-4.25-9.5-9.5-9.5zm0 1.5c4.42 0 8 3.58 8 8s-3.58 8-8 8-8-3.58-8-8 3.58-8 8-8zm-1 3.5v1.27c-1.92.36-3 1.6-3 3.23 0 1.76 1.15 2.77 3 3.12v3.7c-1.25-.33-1.98-1.07-2.13-2.02h-1.5c.16 1.77 1.48 3.03 3.63 3.32V22h2v-1.28c1.93-.37 3.05-1.63 3.05-3.3 0-1.84-1.21-2.82-3.05-3.17v-3.5c1.1.28 1.73.96 1.88 1.85h1.5c-.17-1.68-1.39-2.87-3.38-3.18V11.5h-2zm0 2.68c.95.23 1.55.8 1.55 1.72 0 .9-.56 1.45-1.55 1.72v-3.44zm2 5.14c-1.05.25-1.7.83-1.7 1.8 0 .96.6 1.55 1.7 1.83v-3.63z"
          fill="#FFF"
        />
      </svg>
    );
  }

  if (s === "DOGE") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className="shrink-0">
        <circle cx="16" cy="16" r="16" fill="#C2A633" />
        <text x="16" y="22" textAnchor="middle" fill="#FFF" fontSize="16" fontWeight="bold">Ð</text>
      </svg>
    );
  }

  if (s === "LINK") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className="shrink-0">
        <circle cx="16" cy="16" r="16" fill="#2A5ADA" />
        <path d="M16 8l7 4v8l-7 4-7-4v-8l7-4zm-4 6v4l4 2.3 4-2.3v-4l-4-2.3-4 2.3z" fill="#FFF" />
      </svg>
    );
  }

  if (s === "AVAX") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className="shrink-0">
        <circle cx="16" cy="16" r="16" fill="#E84142" />
        <path d="M18.8 8.5L23.5 17h-3.3l-2.8-5.2-1.6 3.2 4.2 8h-4.2l-3-6-3.8 6H7l8.2-14.5h3.6z" fill="#FFF" />
      </svg>
    );
  }

  if (s === "UNI") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className="shrink-0">
        <circle cx="16" cy="16" r="16" fill="#FF007A" />
        <text x="16" y="21" textAnchor="middle" fill="#FFF" fontSize="13" fontWeight="bold">UNI</text>
      </svg>
    );
  }

  if (s === "AAVE") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className="shrink-0">
        <circle cx="16" cy="16" r="16" fill="#2EBAC6" />
        <text x="16" y="21" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="bold">AAVE</text>
      </svg>
    );
  }

  if (s === "LDO") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32" className="shrink-0">
        <circle cx="16" cy="16" r="16" fill="#F4837D" />
        <text x="16" y="21" textAnchor="middle" fill="#FFF" fontSize="11" fontWeight="bold">LDO</text>
      </svg>
    );
  }

  // Fallback disc
  return (
    <span
      className="grid shrink-0 place-items-center rounded-full text-[9px] font-bold text-white shadow-sm"
      style={{ width: size, height: size, background: "linear-gradient(135deg, #6366f1, #a855f7)" }}
    >
      {s.slice(0, 2)}
    </span>
  );
}

export const renderTokenIcon = (symbol: string, size = 26) => (
  <TokenIcon symbol={symbol} size={size} />
);

