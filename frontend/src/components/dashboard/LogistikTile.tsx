import type { Phase } from "@/hooks/useDominoEffect"

interface Props {
  phase: Phase
  syncCount: number
  fullscreen?: boolean
}

export function LogistikTile({ phase, syncCount, fullscreen }: Props) {
  const outer = fullscreen
    ? "relative flex h-screen flex-col overflow-hidden bg-[hsl(160,20%,5%)]"
    : "relative flex min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-gray-900/80"

  const sz = fullscreen ? "text-sm" : "text-[10px]"
  const szSm = fullscreen ? "text-xs" : "text-[9px]"
  const szXs = fullscreen ? "text-[10px]" : "text-[8px]"
  const pad = fullscreen ? "p-4" : "p-2"
  const dotSize = fullscreen ? "h-5 w-5" : "h-[15px] w-[15px]"
  const innerDot = fullscreen ? "h-3 w-3" : "h-2 w-2"

  return (
    <div className={outer}>
      <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-1.5">
        <div className="flex items-center gap-2">
          <span className={fullscreen ? "text-xl" : "text-sm"}>🚚</span>
          <span className={`font-bold uppercase tracking-wider text-white/60 ${fullscreen ? "text-sm" : "text-[10px]"}`}>
            Logistik / Fahrer
          </span>
        </div>
        <div className="flex items-center gap-2">
          {phase === "triggered" && (
            <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2 py-0.5">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              <span className={`font-mono font-bold text-emerald-400 ${szSm}`}>SYNC {syncCount}/4</span>
            </div>
          )}
          <span className={`rounded-full bg-white/5 px-2 py-0.5 font-bold text-white/40 ${szSm}`}>Route A</span>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Left: Route timeline */}
        <div className="flex min-h-0 w-1/2 flex-col border-r border-white/10">
          <div className={`flex shrink-0 items-center justify-between border-b border-white/5 bg-white/[0.02] px-3 ${fullscreen ? "py-3" : "py-1.5"}`}>
            <span className={`font-bold uppercase tracking-wider text-white/30 ${szSm}`}>Nächster Stopp</span>
            <span className={`font-mono font-bold text-[hsl(72,100%,62%)] ${sz}`}>ETA 04:32</span>
          </div>

          <div className={`min-h-0 flex-1 overflow-auto ${fullscreen ? "px-6 py-4" : "px-3 py-2"}`}>
            <div className="relative space-y-0">
              <div className="absolute bottom-2 left-[7px] top-2 w-px bg-white/10" />

              {/* Stop 1 — completed */}
              <div className={`relative flex items-start gap-3 ${fullscreen ? "pb-6" : "pb-3"}`}>
                <div className={`relative z-10 mt-0.5 flex shrink-0 items-center justify-center rounded-full bg-emerald-500/20 ${dotSize}`}>
                  <div className={`rounded-full bg-emerald-400 ${innerDot}`} />
                </div>
                <div className="min-w-0">
                  <p className={`font-bold text-white/50 ${sz}`}>Backstube Zentral</p>
                  <p className={`text-white/25 ${szSm}`}>Beladen · 03:45</p>
                </div>
                <span className={`ml-auto shrink-0 text-emerald-400/60 ${szSm}`}>✓</span>
              </div>

              {/* Stop 2 — active */}
              <div className={`relative flex items-start gap-3 ${fullscreen ? "pb-6" : "pb-3"}`}>
                <div className={`relative z-10 mt-0.5 flex shrink-0 items-center justify-center rounded-full bg-[hsl(72,100%,62%)]/20 ring-2 ring-[hsl(72,100%,62%)]/30 ${dotSize}`}>
                  <div className={`animate-pulse rounded-full bg-[hsl(72,100%,62%)] ${innerDot}`} />
                </div>
                <div className="min-w-0">
                  <p className={`font-bold text-white ${sz}`}>Köln-Ehrenfeld</p>
                  <p className={`transition-colors duration-300 ${szSm} ${
                    phase === "triggered" ? "font-semibold text-yellow-400" : "text-white/40"
                  }`}>
                    {phase === "triggered" ? "Ladeliste aktualisiert!" : "5 Artikel · ETA 04:32"}
                  </p>
                </div>
                <span className={`ml-auto shrink-0 rounded bg-[hsl(72,100%,62%)]/10 px-1.5 py-0.5 font-bold text-[hsl(72,100%,62%)] ${szXs}`}>NÄCHST</span>
              </div>

              {/* Stop 3 */}
              <div className={`relative flex items-start gap-3 ${fullscreen ? "pb-6" : "pb-3"}`}>
                <div className={`relative z-10 mt-0.5 flex shrink-0 items-center justify-center rounded-full bg-white/10 ${dotSize}`}>
                  <div className={`rounded-full bg-white/30 ${innerDot}`} />
                </div>
                <div className="min-w-0">
                  <p className={`font-bold text-white/40 ${sz}`}>Bonn-Zentrum</p>
                  <p className={`text-white/25 ${szSm}`}>3 Artikel · ETA 05:10</p>
                </div>
              </div>

              {/* Stop 4 */}
              <div className="relative flex items-start gap-3">
                <div className={`relative z-10 mt-0.5 flex shrink-0 items-center justify-center rounded-full bg-white/10 ${dotSize}`}>
                  <div className={`rounded-full bg-white/30 ${innerDot}`} />
                </div>
                <div className="min-w-0">
                  <p className={`font-bold text-white/40 ${sz}`}>Düsseldorf-Süd</p>
                  <p className={`text-white/25 ${szSm}`}>2 Artikel · ETA 05:48</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Load list */}
        <div className="flex min-h-0 w-1/2 flex-col">
          <div className={`flex shrink-0 items-center justify-between border-b border-white/5 bg-white/[0.02] px-3 ${fullscreen ? "py-3" : "py-1.5"}`}>
            <span className={`font-bold uppercase tracking-wider text-white/30 ${szSm}`}>Ladeliste</span>
            <span className={`text-white/25 ${szSm}`}>Köln-Ehrenfeld</span>
          </div>

          <div className={`min-h-0 flex-1 overflow-auto ${fullscreen ? "space-y-2 p-4" : "space-y-1 p-2"}`}>
            <div className={`rounded-lg border transition-all duration-300 ${pad} ${
              phase === "triggered" ? "border-red-500/30 bg-red-500/5" : "border-white/10 bg-white/5"
            }`}>
              <div className="flex items-center justify-between">
                <p className={`font-bold transition-all duration-300 ${sz} ${
                  phase === "triggered" ? "text-red-400/50 line-through decoration-red-500" : "text-white"
                }`}>100x Apfelkuchen</p>
                <span className={`font-bold transition-colors duration-300 ${szXs} ${
                  phase === "triggered" ? "text-red-400" : "text-white/30"
                }`}>{phase === "triggered" ? "STORNO" : "OK"}</span>
              </div>
            </div>

            <div className={`rounded-lg border border-emerald-500/40 bg-emerald-500/10 transition-all duration-300 ${pad} ${
              phase === "triggered" ? "max-h-20 opacity-100" : "pointer-events-none max-h-0 overflow-hidden opacity-0"
            }`}>
              <div className="flex items-center justify-between">
                <p className={`font-bold text-emerald-400 ${sz}`}>100x Kirschkuchen</p>
                <span className={`font-bold text-emerald-400 ${szXs}`}>NEU</span>
              </div>
            </div>

            {[
              { name: "60x Brezn" },
              { name: "40x Croissant" },
              { name: "25x Mohnschnecke" },
              { name: "80x Sonntagsbrötchen" },
            ].map((item) => (
              <div key={item.name} className={`rounded-lg border border-white/10 bg-white/5 ${pad}`}>
                <div className="flex items-center justify-between">
                  <p className={`font-bold text-white ${sz}`}>{item.name}</p>
                  <span className={`text-white/30 ${szXs}`}>OK</span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom nav */}
          <div className={`flex shrink-0 items-center justify-around border-t border-white/10 bg-white/[0.02] px-2 ${fullscreen ? "py-3" : "py-1.5"}`}>
            <button className="flex flex-col items-center gap-0.5 text-[hsl(72,100%,62%)]">
              <svg className={fullscreen ? "h-5 w-5" : "h-3.5 w-3.5"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>
              <span className={`font-bold ${fullscreen ? "text-[9px]" : "text-[7px]"}`}>Route</span>
            </button>
            <button className="flex flex-col items-center gap-0.5 text-white/30">
              <svg className={fullscreen ? "h-5 w-5" : "h-3.5 w-3.5"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
              <span className={`font-bold ${fullscreen ? "text-[9px]" : "text-[7px]"}`}>Liste</span>
            </button>
            <button className="flex flex-col items-center gap-0.5 text-white/30">
              <svg className={fullscreen ? "h-5 w-5" : "h-3.5 w-3.5"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
              <span className={`font-bold ${fullscreen ? "text-[9px]" : "text-[7px]"}`}>Chat</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
