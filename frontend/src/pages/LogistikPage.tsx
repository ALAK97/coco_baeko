import { Link } from "react-router"
import { useDominoEffect } from "@/hooks/useDominoEffect"
import { LogistikTile } from "@/components/dashboard/LogistikTile"

export function LogistikPage() {
  const { phase, syncCount, triggerDominoEffect, resetDemo } = useDominoEffect({ triggerKey: "3" })

  return (
    <div className="relative">
      <LogistikTile phase={phase} syncCount={syncCount} fullscreen />
      <div className="fixed left-4 top-4 z-20 flex items-center gap-2">
        <Link to="/dashboard" className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/60 backdrop-blur transition hover:bg-white/10 hover:text-white">
          ← Dashboard
        </Link>
        <button onClick={triggerDominoEffect} disabled={phase !== "idle"} className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/60 backdrop-blur transition hover:bg-white/10 disabled:opacity-30">
          <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white/60">3</kbd>
          Trigger
        </button>
        {phase === "triggered" && (
          <button onClick={resetDemo} className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/60 backdrop-blur transition hover:bg-white/10">
            Reset
          </button>
        )}
      </div>
    </div>
  )
}
