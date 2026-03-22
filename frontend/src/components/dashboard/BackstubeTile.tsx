import type { Phase } from "@/hooks/useDominoEffect"

interface Props {
  phase: Phase
  fullscreen?: boolean
}

export function BackstubeTile({ phase, fullscreen }: Props) {
  const outer = fullscreen
    ? "relative flex h-screen flex-col overflow-hidden bg-gray-50"
    : "relative flex min-h-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"

  return (
    <div className={outer}>
      {/* Header */}
      <div className={`flex shrink-0 items-center justify-between border-b border-gray-100 px-4 ${fullscreen ? "py-3" : "py-2"}`}>
        <div className="flex items-center gap-2">
          <div className={`flex shrink-0 items-center justify-center rounded-full bg-orange-100 ${fullscreen ? "h-10 w-10" : "h-7 w-7"}`}>
            <span className={fullscreen ? "text-lg" : "text-sm"}>👨‍🍳</span>
          </div>
          <span className={`font-semibold text-gray-800 ${fullscreen ? "text-sm" : "text-[10px]"}`}>
            Backstube / KDS
          </span>
        </div>
        <span className={`font-medium text-gray-400 ${fullscreen ? "text-xs" : "text-[9px]"}`}>Produktionsplan</span>
      </div>

      <div className={`flex min-h-0 flex-1 flex-col items-center justify-center overflow-auto ${fullscreen ? "gap-8 p-12" : "gap-4 p-4"}`}>
        <div className="text-center">
          <p className={`font-black tracking-tight transition-all duration-300 ${
            fullscreen ? "text-7xl" : "text-4xl"
          } ${phase === "triggered" ? "text-red-400 line-through decoration-red-400 decoration-4" : "text-gray-900"}`}>
            100x Apfelkuchen
          </p>
          <div className={fullscreen ? "mt-4" : "mt-2"}>
            <span className={`inline-block rounded-full font-semibold transition-colors duration-300 ${
              fullscreen ? "px-4 py-1.5 text-sm" : "px-3 py-0.5 text-[10px]"
            } ${phase === "triggered" ? "bg-red-100 text-red-600" : "bg-emerald-100 text-emerald-600"}`}>
              {phase === "triggered" ? "Storniert" : "Aktiv"}
            </span>
          </div>
        </div>

        {/* Warning box */}
        <div className={`w-full rounded-2xl border-2 border-amber-200 bg-amber-50 transition-all duration-300 ${
          fullscreen ? "max-w-xl p-8" : "max-w-sm p-4"
        } ${phase === "triggered" ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}>
          <p className={`text-center font-black text-amber-600 ${fullscreen ? "text-4xl" : "text-xl"}`}>🚨 Rohstoff-Ausfall!</p>
          <p className={`mt-1 text-center font-semibold text-amber-500 ${fullscreen ? "text-lg" : "text-xs"}`}>
            KI-Orchestrator switcht auf Ersatzproduktion:
          </p>
          <p className={`mt-1 text-center font-black text-emerald-600 ${fullscreen ? "text-5xl" : "text-2xl"}`}>100x Kirschkuchen</p>
        </div>
      </div>
    </div>
  )
}
