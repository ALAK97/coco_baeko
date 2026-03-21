import type { Phase } from "@/hooks/useDominoEffect"

interface Props {
  phase: Phase
  triggerDominoEffect: () => void
  fullscreen?: boolean
}

export function LaderampeTile({ phase, triggerDominoEffect, fullscreen }: Props) {
  const outer = fullscreen
    ? "relative flex h-screen flex-col overflow-hidden bg-[hsl(160,20%,5%)]"
    : "relative flex min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-gray-900/80"

  return (
    <div className={outer}>
      <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-1.5">
        <div className="flex items-center gap-2">
          <span className={fullscreen ? "text-xl" : "text-sm"}>📦</span>
          <span className={`font-bold uppercase tracking-wider text-white/60 ${fullscreen ? "text-sm" : "text-[10px]"}`}>
            Laderampe / Wareneingang
          </span>
        </div>
        <span className={`rounded-full font-bold uppercase transition-colors duration-300 ${
          fullscreen ? "px-3 py-1 text-xs" : "px-2 py-0.5 text-[9px]"
        } ${phase === "triggered" ? "bg-red-500/20 text-red-400" : "bg-emerald-500/20 text-emerald-400"}`}>
          {phase === "triggered" ? "Alert" : "Bereit"}
        </span>
      </div>

      <div className={`flex min-h-0 flex-1 flex-col items-center justify-center overflow-auto ${fullscreen ? "gap-8 p-12" : "gap-3 p-4"}`}>
        {/* Processing overlay */}
        {phase === "processing" && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-900/90 backdrop-blur-sm">
            <div className="text-center">
              <div className={`mx-auto animate-spin rounded-full border-4 border-[hsl(72,100%,62%)]/30 border-t-[hsl(72,100%,62%)] ${fullscreen ? "mb-6 h-16 w-16" : "mb-3 h-10 w-10"}`} />
              <p className={`font-bold text-[hsl(72,100%,62%)] ${fullscreen ? "text-2xl" : "text-base"}`}>Verarbeite Voice-Command...</p>
              <p className={`mt-1 text-white/40 ${fullscreen ? "text-sm" : "text-[10px]"}`}>KI analysiert Sprachbefehl</p>
            </div>
          </div>
        )}

        {/* Mic button */}
        <button
          onClick={triggerDominoEffect}
          disabled={phase !== "idle"}
          className={`group flex shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
            fullscreen ? "h-28 w-28" : "h-16 w-16"
          } ${phase === "idle"
            ? "bg-white/10 hover:bg-[hsl(72,100%,62%)]/20 hover:shadow-[0_0_30px_rgba(190,255,60,0.2)]"
            : "bg-white/5 opacity-50"
          }`}
        >
          <span className={`transition-transform duration-200 group-hover:scale-110 ${fullscreen ? "text-5xl" : "text-2xl"}`}>🎙️</span>
        </button>
        <p className={`font-medium text-white/30 ${fullscreen ? "text-sm" : "text-[10px]"}`}>Push to Talk</p>

        {/* Delivery list */}
        <div className={`w-full space-y-1.5 ${fullscreen ? "max-w-lg" : "max-w-xs"}`}>
          <p className={`font-bold uppercase tracking-wider text-white/30 ${fullscreen ? "text-xs" : "text-[9px]"}`}>Anstehende Lieferungen</p>
          <div className={`rounded-lg border transition-all duration-300 ${fullscreen ? "p-4" : "p-2.5"} ${
            phase === "triggered" ? "border-red-500/40 bg-red-500/10" : "border-white/10 bg-white/5"
          }`}>
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className={`font-bold transition-colors duration-300 ${fullscreen ? "text-base" : "text-xs"} ${phase === "triggered" ? "text-red-400" : "text-white"}`}>
                  {phase === "triggered" ? "Äpfel (Müller) — ANNAHME VERWEIGERT" : "50kg Äpfel (Müller)"}
                </p>
                <p className={`${fullscreen ? "text-sm" : "text-[10px]"} ${phase === "triggered" ? "font-semibold text-red-400/80" : "text-white/40"}`}>
                  {phase === "triggered" ? "Grund: Schimmelbefall" : "Lieferung 04:00 Uhr"}
                </p>
              </div>
              <span className={`shrink-0 rounded-full font-bold transition-colors duration-300 ${fullscreen ? "px-3 py-1 text-xs" : "px-2 py-0.5 text-[9px]"} ${
                phase === "triggered" ? "bg-red-500/20 text-red-400" : "bg-emerald-500/20 text-emerald-400"
              }`}>
                {phase === "triggered" ? "ABGELEHNT" : "Ausstehend"}
              </span>
            </div>
          </div>
          <div className={`rounded-lg border border-white/10 bg-white/5 ${fullscreen ? "p-4" : "p-2.5"}`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`font-bold text-white ${fullscreen ? "text-base" : "text-xs"}`}>20kg Kirschen (Weber)</p>
                <p className={`text-white/40 ${fullscreen ? "text-sm" : "text-[10px]"}`}>Lieferung 05:30 Uhr</p>
              </div>
              <span className={`rounded-full bg-emerald-500/20 font-bold text-emerald-400 ${fullscreen ? "px-3 py-1 text-xs" : "px-2 py-0.5 text-[9px]"}`}>Ausstehend</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
