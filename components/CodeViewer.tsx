import { useState, useMemo } from "react";
import type { ComponentFile } from "../../lib/registry";

export function CodeViewer({ files }: { files: ComponentFile[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const activeFile = files[activeIdx] || files[0] || { name: "index.tsx", content: "" };

  const handleCopy = async () => {
    if (!activeFile?.content) return;
    await navigator.clipboard.writeText(activeFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = useMemo(() => {
    return (activeFile.content || "").split("\n");
  }, [activeFile]);

  // Syntax highlighting helper for code lines
  const highlightLine = (codeLine: string) => {
    if (codeLine.trim().startsWith("//") || codeLine.trim().startsWith("/*")) {
      return <span className="text-[#6e7681] italic">{codeLine}</span>;
    }

    // Split and highlight keywords, strings, tags, and symbols
    const parts = codeLine.split(/(".*?"|'.*?'|`.*?`|\b(?:import|export|from|default|const|let|var|function|return|interface|type|class|new|if|else|switch|case|break|typeof|as|async|await)\b|[{}()[\]<>,.:;=+\-*/|&])/g);

    return parts.map((part, i) => {
      if (!part) return null;
      if (
        /^(?:import|export|from|default|const|let|var|function|return|interface|type|class|new|if|else|switch|case|break|typeof|as|async|await)$/.test(
          part
        )
      ) {
        return (
          <span key={i} className="text-[#ff7b72] font-semibold">
            {part}
          </span>
        );
      }
      if (part.startsWith('"') || part.startsWith("'") || part.startsWith("`")) {
        return (
          <span key={i} className="text-[#a5d6ff]">
            {part}
          </span>
        );
      }
      if (/^[{}()[\]<>,.:;=+\-*/|&]$/.test(part)) {
        return (
          <span key={i} className="text-[#79c0ff]">
            {part}
          </span>
        );
      }
      if (/^[A-Z][a-zA-Z0-9_]*$/.test(part)) {
        return (
          <span key={i} className="text-[#ffa657]">
            {part}
          </span>
        );
      }
      return <span key={i} className="text-[#c9d1d9]">{part}</span>;
    });
  };

  return (
    <div className="w-full rounded-2xl border border-white/[0.08] bg-[#0d0d0d] overflow-hidden shadow-2xl font-mono text-[13px]">
      {/* Tab bar header */}
      <div className="flex h-11 w-full items-center justify-between border-b border-white/[0.08] bg-[#141414] px-3">
        {/* File Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto faint-scroll py-1">
          {files.map((file, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={file.name + idx}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer select-none ${
                  isActive
                    ? "bg-[#1f1f1f] text-white shadow-sm border border-white/10"
                    : "text-white/50 hover:bg-white/[0.04] hover:text-white/80 border border-transparent"
                }`}
              >
                {/* File icon */}
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className={file.name.endsWith(".css") ? "text-sky-400" : "text-blue-400"}
                >
                  <path d="M3 2H10L14 6V14H3V2Z" />
                  <path d="M10 2V6H14" />
                </svg>
                <span>{file.name}</span>
              </button>
            );
          })}
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-2 pl-3 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-sans font-medium text-white/70 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer border border-white/10"
          >
            {copied ? (
              <>
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M2 8L6 12L14 4" className="text-emerald-400" />
                </svg>
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="5" y="5" width="9" height="9" rx="1.5" />
                  <path d="M11 2H3C2.44772 2 2 2.44772 2 3V11" />
                </svg>
                <span>Copy file</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Editor body with line numbers */}
      <div className="max-h-[600px] overflow-auto faint-scroll p-4 leading-[1.65]">
        <div className="table w-full">
          {lines.map((line, idx) => (
            <div key={idx} className="table-row group hover:bg-white/[0.02]">
              {/* Line number gutter */}
              <div className="table-cell pr-5 select-none text-right text-white/20 text-xs w-[40px] align-top">
                {idx + 1}
              </div>
              {/* Code line */}
              <div className="table-cell whitespace-pre font-mono text-[13px] text-[#c9d1d9] align-top">
                {highlightLine(line)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

