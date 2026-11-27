import { useState } from "react";

export function HeroGridTile({
  src,
  alt = "",
  className = "",
  style,
  draggable = false,
  decoding = "async",
  loading = "eager",
  width = 400,
  height = 300,
  ...rest
}: React.ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  alt?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`aspect-[4/3] w-full rounded-lg bg-[#0c0c14] border border-white/[0.06] p-2.5 flex flex-col justify-between overflow-hidden select-none ${className}`}
        style={style}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
            <span className="h-1.5 w-10 rounded bg-white/15" />
          </div>
          <span className="h-1 w-6 rounded bg-white/10" />
        </div>
        <div className="space-y-1 my-1">
          <div className="h-1 w-full rounded bg-white/[0.08]" />
          <div className="h-1 w-3/4 rounded bg-white/[0.05]" />
          <div className="h-1 w-1/2 rounded bg-white/[0.04]" />
        </div>
        <div className="flex items-center gap-1 pt-1 border-t border-white/[0.05]">
          <div className="h-3.5 flex-1 rounded bg-emerald-500/10 flex items-center px-1">
            <div className="h-1 w-1/2 rounded bg-emerald-400/50" />
          </div>
          <div className="h-3.5 w-6 rounded bg-white/[0.06]" />
        </div>
      </div>
    );
  }

  return (
    <img
      alt={alt}
      draggable={draggable}
      decoding={decoding}
      loading={loading}
      width={width}
      height={height}
      onError={(e) => {
        (e.currentTarget as HTMLElement).style.display = "none";
        setHasError(true);
      }}
      className={`aspect-[4/3] w-full rounded-lg object-cover bg-[#0b0b14] ${className}`}
      src={src}
      style={style}
      {...rest}
    />
  );
}
