import { Link } from "react-router"
import { useDominoEffect } from "@/hooks/useDominoEffect"
import { LogistikTile } from "@/components/dashboard/LogistikTile"

export function LogistikPage() {
  const { phase, syncCount, triggerDominoEffect, resetDemo } = useDominoEffect()

  return (
    <div className="relative">
      <LogistikTile phase={phase} syncCount={syncCount} fullscreen />
      <div className="fixed left-4 top-4 z-20 flex items-center gap-2">
        <Link to="/dashboard" className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/60 backdrop-blur transition hover:bg-white/10 hover:text-white">
          ← Dashboard
        </Link>
        <button onClick={triggerDominoEffect} disabled={phase !== "idle"} className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/60 backdrop-blur transition hover:bg-white/10 disabled:opacity-30">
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
