import { Link } from "react-router"
import { useDominoEffect } from "@/hooks/useDominoEffect"
import { LaderampeTile } from "@/components/dashboard/LaderampeTile"
import { BackstubeTile } from "@/components/dashboard/BackstubeTile"
import { LogistikTile } from "@/components/dashboard/LogistikTile"
import { FilialeTile } from "@/components/dashboard/FilialeTile"

export function DashboardPage() {
  const { phase, syncCount, triggerDominoEffect, resetDemo } = useDominoEffect()

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[hsl(160,20%,5%)]">
      {/* Top bar */}
      <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-2">
        <div className="flex items-center gap-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[hsl(72,100%,62%)]">
            <span className="text-xs font-black text-gray-900">O</span>
          </div>
          <div>
            <h1 className="text-xs font-bold tracking-wide text-white">BÄKO ORCHESTRATOR</h1>
            <p className="text-[9px] font-medium uppercase tracking-widest text-white/40">
              Live Monitor &mdash; God Mode
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1">
            <span className={`h-2 w-2 rounded-full transition-colors duration-300 ${
              phase === "idle" ? "bg-emerald-400"
                : phase === "processing" ? "animate-pulse bg-yellow-400"
                  : "bg-pink-400"
            }`} />
            <span className="font-mono text-[10px] text-white/60">
              {phase === "idle" ? "System OK" : phase === "processing" ? "Processing..." : "Alert Active"}
            </span>
          </div>
          {phase === "triggered" && (
            <button onClick={resetDemo} className="rounded-full border border-white/20 px-3 py-1 text-[10px] font-medium text-white/70 transition hover:bg-white/10">
              Reset Demo
            </button>
          )}
          <span className="text-[9px] text-white/30">[SPACE] = Voice Trigger</span>
        </div>
      </div>

      {/* 2x2 Grid */}
      <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-[1fr_1fr] gap-2 p-2">
        <Link to="/dashboard/laderampe" className="min-h-0">
          <LaderampeTile phase={phase} triggerDominoEffect={triggerDominoEffect} />
        </Link>
        <Link to="/dashboard/backstube" className="min-h-0">
          <BackstubeTile phase={phase} />
        </Link>
        <Link to="/dashboard/logistik" className="min-h-0">
          <LogistikTile phase={phase} syncCount={syncCount} />
        </Link>
        <Link to="/dashboard/filiale" className="min-h-0">
          <FilialeTile phase={phase} />
        </Link>
      </div>
    </div>
  )
}
