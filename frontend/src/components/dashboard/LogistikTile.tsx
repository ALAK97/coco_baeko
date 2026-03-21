import type { Phase } from "@/hooks/useDominoEffect"

interface Props {
  phase: Phase
  syncCount: number
  fullscreen?: boolean
}

interface Stop {
  id: number
  label: string
  x: number
  y: number
  done?: boolean
  active?: boolean
  time: string
  items?: number
  skipped?: boolean
  isNew?: boolean
}

const stopsIdle: Stop[] = [
  { id: 1, label: "Backstube Zentral", x: 15, y: 75, done: true, time: "03:45" },
  { id: 2, label: "Köln-Ehrenfeld", x: 35, y: 40, active: true, time: "04:32", items: 5 },
  { id: 3, label: "Bonn-Zentrum", x: 65, y: 60, time: "05:10", items: 3 },
  { id: 4, label: "Düsseldorf-Süd", x: 85, y: 25, time: "05:48", items: 2 },
]

const stopsTriggered: Stop[] = [
  { id: 1, label: "Backstube Zentral", x: 15, y: 75, done: true, time: "03:45" },
  { id: 2, label: "Köln-Ehrenfeld", x: 35, y: 40, active: true, time: "04:32", items: 5 },
  { id: 5, label: "Lager Süd (Kirschen)", x: 50, y: 22, time: "04:55", items: 1, isNew: true },
  { id: 3, label: "Bonn-Zentrum", x: 65, y: 60, time: "05:25", items: 3, skipped: false },
  { id: 4, label: "Düsseldorf-Süd", x: 85, y: 25, time: "06:05", items: 2 },
]

const truckPos = { x: 26, y: 56 }

function buildRoute(stops: Stop[]) {
  if (stops.length < 2) return ""
  let d = `M ${stops[0].x},${stops[0].y}`
  for (let i = 1; i < stops.length; i++) {
    const prev = stops[i - 1]
    const curr = stops[i]
    const dx = curr.x - prev.x
    const dy = curr.y - prev.y
    d += ` C ${prev.x + dx * 0.4},${prev.y + dy * 0.1} ${curr.x - dx * 0.4},${curr.y - dy * 0.1} ${curr.x},${curr.y}`
  }
  return d
}

export function LogistikTile({ phase, syncCount, fullscreen }: Props) {
  const outer = fullscreen
    ? "relative flex h-screen flex-col overflow-hidden bg-[hsl(160,20%,5%)]"
    : "relative flex min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-gray-900/80"

  const szSm = fullscreen ? "text-xs" : "text-[9px]"
  const triggered = phase === "triggered"
  const stops = triggered ? stopsTriggered : stopsIdle
  const routePath = buildRoute(stops)

  return (
    <div className={outer}>
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-1.5">
        <div className="flex items-center gap-2">
          <span className={fullscreen ? "text-xl" : "text-sm"}>🚚</span>
          <span className={`font-bold uppercase tracking-wider text-white/60 ${fullscreen ? "text-sm" : "text-[10px]"}`}>
            Logistik / Fahrer
          </span>
        </div>
        <div className="flex items-center gap-2">
          {triggered && (
            <div className="flex items-center gap-1.5 rounded-full bg-yellow-500/20 px-2 py-0.5">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-yellow-400" />
              <span className={`font-mono font-bold text-yellow-400 ${szSm}`}>UMGELEITET</span>
            </div>
          )}
          {triggered && (
            <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2 py-0.5">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              <span className={`font-mono font-bold text-emerald-400 ${szSm}`}>SYNC {syncCount}/4</span>
            </div>
          )}
          <span className={`rounded-full px-2 py-0.5 font-bold transition-colors duration-300 ${szSm} ${
            triggered ? "bg-yellow-500/10 text-yellow-400" : "bg-white/5 text-white/40"
          }`}>{triggered ? "Route A*" : "Route A"}</span>
        </div>
      </div>

      {/* Full-width map with overlay panel */}
      <div className="relative min-h-0 flex-1 overflow-hidden">
        {/* SVG Map */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          {/* Grid */}
          {Array.from({ length: 20 }, (_, i) => (
            <g key={i}>
              <line x1={i * 5} y1={0} x2={i * 5} y2={100} stroke="white" strokeOpacity={0.025} strokeWidth={0.2} />
              <line x1={0} y1={i * 5} x2={100} y2={i * 5} stroke="white" strokeOpacity={0.025} strokeWidth={0.2} />
            </g>
          ))}

          {/* Background roads */}
          <path d="M 0,30 Q 20,28 50,35 T 100,30" fill="none" stroke="white" strokeOpacity={0.05} strokeWidth={3} strokeLinecap="round" />
          <path d="M 0,65 Q 30,60 55,68 T 100,60" fill="none" stroke="white" strokeOpacity={0.05} strokeWidth={3} strokeLinecap="round" />
          <path d="M 25,0 Q 28,30 32,50 T 30,100" fill="none" stroke="white" strokeOpacity={0.04} strokeWidth={2} strokeLinecap="round" />
          <path d="M 60,0 Q 58,25 65,50 T 62,100" fill="none" stroke="white" strokeOpacity={0.04} strokeWidth={2} strokeLinecap="round" />
          <path d="M 80,0 Q 82,30 78,55 T 85,100" fill="none" stroke="white" strokeOpacity={0.04} strokeWidth={2} strokeLinecap="round" />
          <path d="M 0,50 Q 40,45 70,55 T 100,48" fill="none" stroke="white" strokeOpacity={0.03} strokeWidth={1.5} strokeLinecap="round" />
          {/* Extra road for the detour */}
          <path d="M 30,15 Q 45,18 55,20 T 75,15" fill="none" stroke="white" strokeOpacity={0.04} strokeWidth={2} strokeLinecap="round" />

          {/* Old route (faded, struck-through) when triggered */}
          {triggered && (
            <path
              d={buildRoute(stopsIdle)}
              fill="none"
              stroke="#ef4444"
              strokeOpacity={0.15}
              strokeWidth={0.6}
              strokeDasharray="1 2"
            />
          )}

          {/* Active route — dashed upcoming */}
          <path
            d={routePath}
            fill="none"
            stroke={triggered ? "#facc15" : "hsl(72,100%,62%)"}
            strokeOpacity={triggered ? 0.35 : 0.2}
            strokeWidth={0.8}
            strokeDasharray="2 1.5"
          >
            {triggered && (
              <animate attributeName="stroke-dashoffset" values="0;-7" dur="1s" repeatCount="indefinite" />
            )}
          </path>

          {/* Completed segment */}
          <path
            d={`M ${stops[0].x},${stops[0].y} C ${stops[0].x + 10},${stops[0].y - 15} ${truckPos.x - 5},${truckPos.y + 5} ${truckPos.x},${truckPos.y}`}
            fill="none"
            stroke="hsl(72,100%,62%)"
            strokeOpacity={0.5}
            strokeWidth={1.2}
            strokeLinecap="round"
          />

          {/* Stop pins */}
          {stops.map((stop) => (
            <g key={stop.id}>
              {/* Active pulse */}
              {stop.active && (
                <>
                  <circle cx={stop.x} cy={stop.y} r={4} fill="hsl(72,100%,62%)" fillOpacity={0.08}>
                    <animate attributeName="r" values="4;8;4" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="fill-opacity" values="0.1;0.02;0.1" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx={stop.x} cy={stop.y} r={3} fill="none" stroke="hsl(72,100%,62%)" strokeOpacity={0.3} strokeWidth={0.5}>
                    <animate attributeName="r" values="3;6;3" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="stroke-opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite" />
                  </circle>
                </>
              )}
              {/* New stop pulse */}
              {stop.isNew && (
                <>
                  <circle cx={stop.x} cy={stop.y} r={4} fill="#facc15" fillOpacity={0.1}>
                    <animate attributeName="r" values="4;9;4" dur="1.5s" repeatCount="indefinite" />
                    <animate attributeName="fill-opacity" values="0.12;0.02;0.12" dur="1.5s" repeatCount="indefinite" />
                  </circle>
                </>
              )}
              {/* Pin */}
              <circle
                cx={stop.x}
                cy={stop.y}
                r={stop.active ? 2.5 : stop.isNew ? 2.5 : 2}
                fill={
                  stop.done ? "#34d399"
                    : stop.active ? "hsl(72,100%,62%)"
                      : stop.isNew ? "#facc15"
                        : "#ffffff20"
                }
                stroke={
                  stop.done ? "#34d39980"
                    : stop.active ? "hsl(72,100%,62%)"
                      : stop.isNew ? "#facc1580"
                        : "#ffffff10"
                }
                strokeWidth={0.8}
              />
              {stop.done && (
                <text x={stop.x} y={stop.y + 0.8} textAnchor="middle" fill="hsl(160,20%,5%)" fontSize={2.5} fontWeight="bold">✓</text>
              )}
              {stop.isNew && (
                <text x={stop.x} y={stop.y + 0.8} textAnchor="middle" fill="hsl(160,20%,5%)" fontSize={2.2} fontWeight="bold">+</text>
              )}
            </g>
          ))}

          {/* Truck */}
          <circle cx={truckPos.x} cy={truckPos.y} r={4} fill="hsl(72,100%,62%)" fillOpacity={0.12}>
            <animate attributeName="r" values="3.5;5.5;3.5" dur="1.5s" repeatCount="indefinite" />
          </circle>
          <circle cx={truckPos.x} cy={truckPos.y} r={2.2} fill="hsl(72,100%,62%)" />
        </svg>

        {/* HTML stop labels */}
        {stops.map((stop) => (
          <div
            key={stop.id}
            className="pointer-events-none absolute transition-all duration-500"
            style={{ left: `${stop.x}%`, top: `${stop.y}%`, transform: "translate(10px, -50%)" }}
          >
            <div className={`whitespace-nowrap rounded-md px-1.5 py-0.5 backdrop-blur-sm ${
              stop.isNew
                ? "bg-yellow-500/10 font-bold text-yellow-400"
                : stop.active
                  ? "bg-[hsl(72,100%,62%)]/10 font-bold text-[hsl(72,100%,62%)]"
                  : stop.done
                    ? "text-emerald-400/50"
                    : "text-white/20"
            } ${fullscreen ? "text-xs" : "text-[7px]"}`}>
              {stop.isNew && "⊕ "}{stop.label}
            </div>
            {stop.isNew && (
              <div className={`mt-0.5 whitespace-nowrap font-bold text-yellow-400/70 ${fullscreen ? "text-[10px]" : "text-[6px]"}`}>
                Neuer Zwischenstopp
              </div>
            )}
            {stop.active && triggered && (
              <div className={`mt-0.5 whitespace-nowrap rounded bg-yellow-500/10 px-1 font-bold text-yellow-400 ${fullscreen ? "text-[10px]" : "text-[6px]"}`}>
                ⚠ Ladeliste geändert!
              </div>
            )}
          </div>
        ))}

        {/* Overlay panel — right side */}
        <div className={`absolute bottom-0 right-0 top-0 flex flex-col border-l border-white/10 bg-gray-950/85 backdrop-blur-md ${fullscreen ? "w-[30%]" : "w-[35%]"}`}>
          {/* Panel header */}
          <div className={`flex shrink-0 items-center justify-between border-b border-white/10 px-3 ${fullscreen ? "py-2.5" : "py-1.5"}`}>
            <span className={`font-bold uppercase tracking-wider text-white/40 ${fullscreen ? "text-xs" : "text-[8px]"}`}>Ladeliste</span>
            <span className={`text-white/25 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}>Köln-Ehrenfeld</span>
          </div>

          {/* Items */}
          <div className={`min-h-0 flex-1 overflow-auto ${fullscreen ? "space-y-1.5 p-3" : "space-y-1 p-1.5"}`}>
            {/* Apfelkuchen */}
            <div className={`rounded-lg border transition-all duration-300 ${fullscreen ? "p-3" : "p-1.5"} ${
              triggered ? "border-red-500/30 bg-red-500/5" : "border-white/10 bg-white/5"
            }`}>
              <div className="flex items-center justify-between">
                <p className={`font-bold transition-all duration-300 ${fullscreen ? "text-sm" : "text-[9px]"} ${
                  triggered ? "text-red-400/50 line-through decoration-red-500" : "text-white"
                }`}>100x Apfelkuchen</p>
                <span className={`font-bold transition-colors duration-300 ${fullscreen ? "text-[10px]" : "text-[7px]"} ${
                  triggered ? "text-red-400" : "text-white/30"
                }`}>{triggered ? "✕" : "OK"}</span>
              </div>
            </div>

            {/* Replacement */}
            <div className={`rounded-lg border border-emerald-500/40 bg-emerald-500/10 transition-all duration-300 ${fullscreen ? "p-3" : "p-1.5"} ${
              triggered ? "max-h-20 opacity-100" : "pointer-events-none max-h-0 overflow-hidden opacity-0"
            }`}>
              <div className="flex items-center justify-between">
                <p className={`font-bold text-emerald-400 ${fullscreen ? "text-sm" : "text-[9px]"}`}>100x Kirschkuchen</p>
                <span className={`font-bold text-emerald-400 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}>NEU</span>
              </div>
            </div>

            {[
              "60x Brezn",
              "40x Croissant",
              "25x Mohnschnecke",
              "80x Sonntagsbrötchen",
            ].map((name) => (
              <div key={name} className={`rounded-lg border border-white/10 bg-white/5 ${fullscreen ? "p-3" : "p-1.5"}`}>
                <div className="flex items-center justify-between">
                  <p className={`font-bold text-white ${fullscreen ? "text-sm" : "text-[9px]"}`}>{name}</p>
                  <span className={`text-white/30 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}>OK</span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom nav */}
          <div className={`flex shrink-0 items-center justify-around border-t border-white/10 bg-white/[0.03] px-1 ${fullscreen ? "py-2.5" : "py-1"}`}>
            <button className="flex flex-col items-center gap-0.5 text-[hsl(72,100%,62%)]">
              <svg className={fullscreen ? "h-4 w-4" : "h-3 w-3"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>
              <span className={`font-bold ${fullscreen ? "text-[8px]" : "text-[6px]"}`}>Route</span>
            </button>
            <button className="flex flex-col items-center gap-0.5 text-white/30">
              <svg className={fullscreen ? "h-4 w-4" : "h-3 w-3"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
              <span className={`font-bold ${fullscreen ? "text-[8px]" : "text-[6px]"}`}>Liste</span>
            </button>
            <button className="flex flex-col items-center gap-0.5 text-white/30">
              <svg className={fullscreen ? "h-4 w-4" : "h-3 w-3"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
              <span className={`font-bold ${fullscreen ? "text-[8px]" : "text-[6px]"}`}>Chat</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
