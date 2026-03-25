"use client";
import { useEffect, useState } from "react";
import { terminalLines, personal } from "@/data/portfolio";

export default function Terminal() {
  const [displayedLines, setDisplayedLines] = useState<{ cmd: string; output: string; done: boolean }[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [phase, setPhase] = useState<"cmd" | "output" | "pause">("cmd");

  useEffect(() => {
    if (currentLine >= terminalLines.length) return;
    const line = terminalLines[currentLine];

    if (phase === "cmd") {
      if (currentChar < line.cmd.length) {
        const t = setTimeout(() => setCurrentChar((c) => c + 1), 55);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setPhase("output"), 200);
        return () => clearTimeout(t);
      }
    }

    if (phase === "output") {
      setDisplayedLines((prev) => {
        const updated = [...prev];
        updated[currentLine] = { cmd: line.cmd, output: line.output, done: true };
        return updated;
      });
      const t = setTimeout(() => {
        setPhase("cmd");
        setCurrentChar(0);
        setCurrentLine((l) => l + 1);
      }, 350);
      return () => clearTimeout(t);
    }
  }, [currentLine, currentChar, phase]);

  // Partial cmd being typed
  const partialCmd =
    currentLine < terminalLines.length && phase === "cmd"
      ? terminalLines[currentLine].cmd.slice(0, currentChar)
      : null;

  return (
    <div className="w-full max-w-2xl mx-auto rounded-xl border border-[#00ff88]/20 bg-[#0d0d0d] overflow-hidden glow-sm">
      {/* Terminal title bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[#00ff88]/10 bg-[#111]">
        <span className="w-3 h-3 rounded-full bg-red-500/80" />
        <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
        <span className="w-3 h-3 rounded-full bg-green-500/80" />
        <span className="ml-3 text-xs text-gray-500 font-mono">
          {personal.name.toLowerCase().replace(" ", "-")} ~ bash
        </span>
      </div>

      {/* Terminal body */}
      <div className="p-5 font-mono text-sm min-h-[240px] space-y-1">
        {displayedLines.map((line, i) => (
          <div key={i}>
            <div className="flex gap-2">
              <span className="text-[#00ff88]">❯</span>
              <span className="text-white">{line.cmd}</span>
            </div>
            <div className="text-gray-400 ml-4 mb-1">{line.output}</div>
          </div>
        ))}

        {/* Actively typing line */}
        {partialCmd !== null && (
          <div className="flex gap-2 items-center">
            <span className="text-[#00ff88]">❯</span>
            <span className="text-white">{partialCmd}</span>
            <span className="w-2 h-4 bg-[#00ff88] animate-blink inline-block" />
          </div>
        )}

        {/* Idle cursor after all done */}
        {currentLine >= terminalLines.length && (
          <div className="flex gap-2 items-center">
            <span className="text-[#00ff88]">❯</span>
            <span className="w-2 h-4 bg-[#00ff88] animate-blink inline-block" />
          </div>
        )}
      </div>
    </div>
  );
}
