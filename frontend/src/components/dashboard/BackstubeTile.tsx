import type { Phase } from "@/hooks/useDominoEffect"

interface Props {
  phase: Phase
  fullscreen?: boolean
}

export function BackstubeTile({ phase, fullscreen }: Props) {
  const outer = fullscreen
    ? "relative flex h-screen flex-col overflow-hidden bg-[hsl(160,20%,5%)]"
    : "relative flex min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-gray-900/80"

  return (
    <div className={outer}>
      <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-1.5">
        <div className="flex items-center gap-2">
          <span className={fullscreen ? "text-xl" : "text-sm"}>👨‍🍳</span>
          <span className={`font-bold uppercase tracking-wider text-white/60 ${fullscreen ? "text-sm" : "text-[10px]"}`}>
            Backstube / KDS
          </span>
        </div>
        <span className={`font-bold uppercase text-white/30 ${fullscreen ? "text-xs" : "text-[9px]"}`}>Produktionsplan</span>
      </div>

      <div className={`flex min-h-0 flex-1 flex-col items-center justify-center overflow-auto ${fullscreen ? "gap-8 p-12" : "gap-4 p-4"}`}>
        <div className="text-center">
          <p className={`font-black tracking-tight transition-all duration-300 ${
            fullscreen ? "text-7xl" : "text-4xl"
          } ${phase === "triggered" ? "text-red-400/50 line-through decoration-red-500 decoration-4" : "text-white"}`}>
            100x Apfelkuchen
          </p>
          <div className={fullscreen ? "mt-4" : "mt-2"}>
            <span className={`inline-block rounded-full font-bold uppercase transition-colors duration-300 ${
              fullscreen ? "px-4 py-1.5 text-sm" : "px-3 py-0.5 text-[10px]"
            } ${phase === "triggered" ? "bg-red-500/20 text-red-400" : "bg-emerald-500/20 text-emerald-400"}`}>
              {phase === "triggered" ? "Storniert" : "Aktiv"}
            </span>
          </div>
        </div>

        {/* Warning box */}
        <div className={`w-full rounded-xl border-2 border-yellow-500/50 bg-yellow-500/10 transition-all duration-300 ${
          fullscreen ? "max-w-xl p-8" : "max-w-sm p-4"
        } ${phase === "triggered" ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}>
          <p className={`text-center font-black text-yellow-400 ${fullscreen ? "text-4xl" : "text-xl"}`}>🚨 Rohstoff-Ausfall!</p>
          <p className={`mt-1 text-center font-semibold text-yellow-300/80 ${fullscreen ? "text-lg" : "text-xs"}`}>
            KI-Orchestrator switcht auf Ersatzproduktion:
          </p>
          <p className={`mt-1 text-center font-black text-emerald-400 ${fullscreen ? "text-5xl" : "text-2xl"}`}>100x Kirschkuchen</p>
        </div>
      </div>
    </div>
  )
}
