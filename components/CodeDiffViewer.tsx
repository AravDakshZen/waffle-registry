import React, { useMemo } from "react";

export interface DiffLine {
  type: "added" | "deleted" | "unchanged";
  text: string;
  oldLineNumber?: number;
  newLineNumber?: number;
}

// Fast Myers / LCS line difference algorithm
export function computeLineDiff(oldStr: string, newStr: string): DiffLine[] {
  const oldLines = oldStr ? oldStr.split("\n") : [];
  const newLines = newStr ? newStr.split("\n") : [];

  const n = oldLines.length;
  const m = newLines.length;

  // Build matrix for LCS
  // For large files (> 2500 lines), fall back to fast heuristic or trim identical prefixes/suffixes
  let prefix = 0;
  while (prefix < n && prefix < m && oldLines[prefix] === newLines[prefix]) {
    prefix++;
  }

  let suffix = 0;
  while (
    suffix < n - prefix &&
    suffix < m - prefix &&
    oldLines[n - 1 - suffix] === newLines[m - 1 - suffix]
  ) {
    suffix++;
  }

  const trimmedOld = oldLines.slice(prefix, n - suffix);
  const trimmedNew = newLines.slice(prefix, m - suffix);

  const tN = trimmedOld.length;
  const tM = trimmedNew.length;

  const result: DiffLine[] = [];

  // 1. Add identical prefix lines
  for (let i = 0; i < prefix; i++) {
    result.push({
      type: "unchanged",
      text: oldLines[i],
      oldLineNumber: i + 1,
      newLineNumber: i + 1,
    });
  }

  // 2. Middle diff
  if (tN === 0) {
    for (let j = 0; j < tM; j++) {
      result.push({
        type: "added",
        text: trimmedNew[j],
        newLineNumber: prefix + j + 1,
      });
    }
  } else if (tM === 0) {
    for (let i = 0; i < tN; i++) {
      result.push({
        type: "deleted",
        text: trimmedOld[i],
        oldLineNumber: prefix + i + 1,
      });
    }
  } else if (tN * tM > 300000) {
    // Large middle block: fast line-by-line comparison
    for (let i = 0; i < tN; i++) {
      result.push({
        type: "deleted",
        text: trimmedOld[i],
        oldLineNumber: prefix + i + 1,
      });
    }
    for (let j = 0; j < tM; j++) {
      result.push({
        type: "added",
        text: trimmedNew[j],
        newLineNumber: prefix + j + 1,
      });
    }
  } else {
    const dp: number[][] = Array.from({ length: tN + 1 }, () => new Array(tM + 1).fill(0));
    for (let i = 0; i < tN; i++) {
      for (let j = 0; j < tM; j++) {
        if (trimmedOld[i] === trimmedNew[j]) {
          dp[i + 1][j + 1] = dp[i][j] + 1;
        } else {
          dp[i + 1][j + 1] = Math.max(dp[i][j + 1], dp[i + 1][j]);
        }
      }
    }

    let i = tN;
    let j = tM;
    const middleDiff: DiffLine[] = [];

    while (i > 0 || j > 0) {
      if (i > 0 && j > 0 && trimmedOld[i - 1] === trimmedNew[j - 1]) {
        middleDiff.unshift({
          type: "unchanged",
          text: trimmedOld[i - 1],
          oldLineNumber: prefix + i,
          newLineNumber: prefix + j,
        });
        i--;
        j--;
      } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
        middleDiff.unshift({
          type: "added",
          text: trimmedNew[j - 1],
          newLineNumber: prefix + j,
        });
        j--;
      } else if (i > 0 && (j === 0 || dp[i][j - 1] < dp[i - 1][j])) {
        middleDiff.unshift({
          type: "deleted",
          text: trimmedOld[i - 1],
          oldLineNumber: prefix + i,
        });
        i--;
      }
    }

    result.push(...middleDiff);
  }

  // 3. Add identical suffix lines
  for (let k = 0; k < suffix; k++) {
    const oldIdx = n - suffix + k;
    const newIdx = m - suffix + k;
    result.push({
      type: "unchanged",
      text: oldLines[oldIdx],
      oldLineNumber: oldIdx + 1,
      newLineNumber: newIdx + 1,
    });
  }

  return result;
}

interface CodeDiffViewerProps {
  oldCode: string;
  newCode: string;
  fileName: string;
}

export function CodeDiffViewer({ oldCode, newCode, fileName }: CodeDiffViewerProps) {
  const diffLines = useMemo(() => computeLineDiff(oldCode, newCode), [oldCode, newCode]);

  const stats = useMemo(() => {
    let added = 0;
    let deleted = 0;
    for (const d of diffLines) {
      if (d.type === "added") added++;
      if (d.type === "deleted") deleted++;
    }
    return { added, deleted };
  }, [diffLines]);

  return (
    <div className="flex flex-col h-full rounded-2xl border border-white/10 bg-[#09090b] overflow-hidden text-xs font-mono">
      {/* File Header Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#141416] border-b border-white/10 select-none">
        <div className="flex items-center gap-2">
          <span className="text-white font-medium">{fileName}</span>
          {oldCode === newCode ? (
            <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] text-white/60">Unchanged</span>
          ) : !oldCode ? (
            <span className="rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 text-[10px]">
              + Added File
            </span>
          ) : !newCode ? (
            <span className="rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 px-2 py-0.5 text-[10px]">
              - Deleted File
            </span>
          ) : (
            <span className="rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 text-[10px]">
              ~ Modified
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 text-[11px]">
          <span className="text-emerald-400 font-semibold">+{stats.added} lines</span>
          <span className="text-rose-400 font-semibold">-{stats.deleted} lines</span>
        </div>
      </div>

      {/* Code diff lines container */}
      <div className="flex-1 overflow-auto faint-scroll bg-[#060608] select-text">
        <table className="w-full border-collapse">
          <tbody>
            {diffLines.map((line, idx) => {
              const isAdded = line.type === "added";
              const isDeleted = line.type === "deleted";

              const rowBg = isAdded
                ? "bg-emerald-500/[0.12] hover:bg-emerald-500/[0.18]"
                : isDeleted
                ? "bg-rose-500/[0.12] hover:bg-rose-500/[0.18]"
                : "hover:bg-white/[0.02]";

              const textCol = isAdded
                ? "text-emerald-300 font-medium"
                : isDeleted
                ? "text-rose-300 line-through opacity-80"
                : "text-zinc-300";

              return (
                <tr key={idx} className={`${rowBg} transition-colors leading-relaxed font-mono`}>
                  {/* Unified single line number */}
                  <td className="w-14 px-2.5 py-0.5 text-right text-white/40 select-none border-r border-white/[0.08] text-[11px] tabular-nums">
                    {line.type === "deleted" ? line.oldLineNumber : line.newLineNumber || line.oldLineNumber || ""}
                  </td>
                  {/* Sign prefix + / - */}
                  <td className="w-6 px-2 py-0.5 text-center select-none font-bold text-[12px]">
                    {isAdded ? (
                      <span className="text-emerald-400">+</span>
                    ) : isDeleted ? (
                      <span className="text-rose-400">-</span>
                    ) : (
                      <span className="text-white/20"> </span>
                    )}
                  </td>
                  {/* Line text */}
                  <td className={`px-3 py-0.5 whitespace-pre overflow-x-hidden ${textCol}`}>
                    {line.text || " "}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

