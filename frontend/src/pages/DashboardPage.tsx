import { Link } from "react-router"
import { useDominoEffect } from "@/hooks/useDominoEffect"
import { LaderampeTile } from "@/components/dashboard/LaderampeTile"
import { BackstubeTile } from "@/components/dashboard/BackstubeTile"
import { LogistikTile } from "@/components/dashboard/LogistikTile"
import { FilialeTile } from "@/components/dashboard/FilialeTile"

export function DashboardPage() {
  const t1 = useDominoEffect({ triggerKey: "1", delay: 3000 })
  const t2 = useDominoEffect({ triggerKey: "2" })
  const t3 = useDominoEffect({ triggerKey: "3" })
  const t4 = useDominoEffect({ triggerKey: "4" })

  const anyTriggered = t1.phase === "triggered" || t2.phase === "triggered" || t3.phase === "triggered" || t4.phase === "triggered"
  const anyProcessing = t1.phase === "processing" || t2.phase === "processing" || t3.phase === "processing" || t4.phase === "processing"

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
              anyProcessing ? "animate-pulse bg-yellow-400"
                : anyTriggered ? "bg-pink-400"
                  : "bg-emerald-400"
            }`} />
            <span className="font-mono text-[10px] text-white/60">
              {anyProcessing ? "Processing..." : anyTriggered ? "Alert Active" : "System OK"}
            </span>
          </div>
          {anyTriggered && (
            <button
              onClick={() => { t1.resetDemo(); t2.resetDemo(); t3.resetDemo(); t4.resetDemo() }}
              className="rounded-full border border-white/20 px-3 py-1 text-[10px] font-medium text-white/70 transition hover:bg-white/10"
            >
              Reset All
            </button>
          )}
          <div className="flex items-center gap-1 text-[9px] text-white/30">
            <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[8px]">1</kbd>
            <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[8px]">2</kbd>
            <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[8px]">3</kbd>
            <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[8px]">4</kbd>
            <span className="ml-0.5">= Trigger</span>
          </div>
        </div>
      </div>

      {/* 2x2 Grid */}
      <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-[1fr_1fr] gap-3 p-3">
        <Link to="/dashboard/laderampe" className="group relative min-h-0 [&>div]:h-full">
          <LaderampeTile phase={t1.phase} triggerDominoEffect={t1.triggerDominoEffect} />
          <div className="absolute left-2 top-2 z-10 flex h-5 w-5 items-center justify-center rounded bg-white/5 font-mono text-[9px] font-bold text-white/20 opacity-0 backdrop-blur transition group-hover:opacity-100">1</div>
        </Link>
        <Link to="/dashboard/backstube" className="group relative min-h-0 [&>div]:h-full">
          <BackstubeTile phase={t2.phase} />
          <div className="absolute left-2 top-2 z-10 flex h-5 w-5 items-center justify-center rounded bg-white/5 font-mono text-[9px] font-bold text-white/20 opacity-0 backdrop-blur transition group-hover:opacity-100">2</div>
        </Link>
        <Link to="/dashboard/logistik" className="group relative min-h-0 [&>div]:h-full">
          <LogistikTile phase={t3.phase} syncCount={t3.syncCount} />
          <div className="absolute left-2 top-2 z-10 flex h-5 w-5 items-center justify-center rounded bg-white/5 font-mono text-[9px] font-bold text-white/20 opacity-0 backdrop-blur transition group-hover:opacity-100">3</div>
        </Link>
        <Link to="/dashboard/filiale" className="group relative min-h-0 [&>div]:h-full">
          <FilialeTile phase={t4.phase} />
          <div className="absolute left-2 top-2 z-10 flex h-5 w-5 items-center justify-center rounded bg-white/5 font-mono text-[9px] font-bold text-white/20 opacity-0 backdrop-blur transition group-hover:opacity-100">4</div>
        </Link>
      </div>
    </div>
  )
}
