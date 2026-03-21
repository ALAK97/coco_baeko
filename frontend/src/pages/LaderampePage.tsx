import { Link } from "react-router"
import { useDominoEffect } from "@/hooks/useDominoEffect"
import { LaderampeTile } from "@/components/dashboard/LaderampeTile"

export function LaderampePage() {
  const { phase, triggerDominoEffect, resetDemo } = useDominoEffect({ triggerKey: "1", delay: 3000 })

  return (
    <div className="relative">
      <LaderampeTile phase={phase} triggerDominoEffect={triggerDominoEffect} fullscreen />
      <div className="fixed left-4 top-4 z-20 flex items-center gap-2">
        <Link to="/dashboard" className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/60 backdrop-blur transition hover:bg-white/10 hover:text-white">
          ← Dashboard
        </Link>
        <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/40 backdrop-blur">
          <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white/60">1</kbd>
          <span>oder Mic klicken</span>
        </div>
        {phase === "triggered" && (
          <button onClick={resetDemo} className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/60 backdrop-blur transition hover:bg-white/10">
            Reset
          </button>
        )}
      </div>
    </div>
  )
}
