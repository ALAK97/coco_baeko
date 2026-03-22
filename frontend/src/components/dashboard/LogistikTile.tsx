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
    ? "relative flex h-screen flex-col overflow-hidden bg-gray-50"
    : "relative flex min-h-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"

  const szSm = fullscreen ? "text-xs" : "text-[9px]"
  const triggered = phase === "triggered"
  const stops = triggered ? stopsTriggered : stopsIdle
  const routePath = buildRoute(stops)

  return (
    <div className={outer}>
      {/* Header */}
      <div className={`flex shrink-0 items-center justify-between border-b border-gray-100 px-4 ${fullscreen ? "py-3" : "py-2"}`}>
        <div className="flex items-center gap-2">
          <div className={`flex shrink-0 items-center justify-center rounded-full bg-blue-100 ${fullscreen ? "h-10 w-10" : "h-7 w-7"}`}>
            <span className={fullscreen ? "text-lg" : "text-sm"}>🚚</span>
          </div>
          <span className={`font-semibold text-gray-800 ${fullscreen ? "text-sm" : "text-[10px]"}`}>
            Logistik / Fahrer
          </span>
        </div>
        <div className="flex items-center gap-2">
          {triggered && (
            <div className="flex items-center gap-1.5 rounded-full bg-amber-100 px-2 py-0.5">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
              <span className={`font-semibold text-amber-600 ${szSm}`}>UMGELEITET</span>
            </div>
          )}
          {triggered && (
            <div className="flex items-center gap-1.5 rounded-full bg-emerald-100 px-2 py-0.5">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              <span className={`font-semibold text-emerald-600 ${szSm}`}>SYNC {syncCount}/4</span>
            </div>
          )}
          <span className={`rounded-full px-2 py-0.5 font-semibold transition-colors duration-300 ${szSm} ${
            triggered ? "bg-amber-100 text-amber-600" : "bg-gray-100 text-gray-500"
          }`}>{triggered ? "Route A*" : "Route A"}</span>
        </div>
      </div>

      {/* Map + panel */}
      <div className="relative min-h-0 flex-1 overflow-hidden">
        {/* SVG Map */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
          {/* Grid */}
          {Array.from({ length: 20 }, (_, i) => (
            <g key={i}>
              <line x1={i * 5} y1={0} x2={i * 5} y2={100} stroke="#94a3b8" strokeOpacity={0.08} strokeWidth={0.2} />
              <line x1={0} y1={i * 5} x2={100} y2={i * 5} stroke="#94a3b8" strokeOpacity={0.08} strokeWidth={0.2} />
            </g>
          ))}

          {/* Background roads */}
          <path d="M 0,30 Q 20,28 50,35 T 100,30" fill="none" stroke="#94a3b8" strokeOpacity={0.2} strokeWidth={3} strokeLinecap="round" />
          <path d="M 0,65 Q 30,60 55,68 T 100,60" fill="none" stroke="#94a3b8" strokeOpacity={0.2} strokeWidth={3} strokeLinecap="round" />
          <path d="M 25,0 Q 28,30 32,50 T 30,100" fill="none" stroke="#94a3b8" strokeOpacity={0.15} strokeWidth={2} strokeLinecap="round" />
          <path d="M 60,0 Q 58,25 65,50 T 62,100" fill="none" stroke="#94a3b8" strokeOpacity={0.15} strokeWidth={2} strokeLinecap="round" />
          <path d="M 80,0 Q 82,30 78,55 T 85,100" fill="none" stroke="#94a3b8" strokeOpacity={0.15} strokeWidth={2} strokeLinecap="round" />
          <path d="M 0,50 Q 40,45 70,55 T 100,48" fill="none" stroke="#94a3b8" strokeOpacity={0.1} strokeWidth={1.5} strokeLinecap="round" />
          <path d="M 30,15 Q 45,18 55,20 T 75,15" fill="none" stroke="#94a3b8" strokeOpacity={0.15} strokeWidth={2} strokeLinecap="round" />

          {/* Old route (faded) when triggered */}
          {triggered && (
            <path
              d={buildRoute(stopsIdle)}
              fill="none"
              stroke="#ef4444"
              strokeOpacity={0.25}
              strokeWidth={0.8}
              strokeDasharray="1 2"
            />
          )}

          {/* Active route */}
          <path
            d={routePath}
            fill="none"
            stroke={triggered ? "#f59e0b" : "#3b82f6"}
            strokeOpacity={triggered ? 0.5 : 0.35}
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
            stroke="#3b82f6"
            strokeOpacity={0.6}
            strokeWidth={1.2}
            strokeLinecap="round"
          />

          {/* Stop pins */}
          {stops.map((stop) => (
            <g key={stop.id}>
              {stop.active && (
                <>
                  <circle cx={stop.x} cy={stop.y} r={4} fill="#3b82f6" fillOpacity={0.1}>
                    <animate attributeName="r" values="4;8;4" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="fill-opacity" values="0.1;0.02;0.1" dur="2s" repeatCount="indefinite" />
                  </circle>
                </>
              )}
              {stop.isNew && (
                <circle cx={stop.x} cy={stop.y} r={4} fill="#f59e0b" fillOpacity={0.15}>
                  <animate attributeName="r" values="4;9;4" dur="1.5s" repeatCount="indefinite" />
                  <animate attributeName="fill-opacity" values="0.15;0.03;0.15" dur="1.5s" repeatCount="indefinite" />
                </circle>
              )}
              <circle
                cx={stop.x}
                cy={stop.y}
                r={stop.active ? 2.5 : stop.isNew ? 2.5 : 2}
                fill={
                  stop.done ? "#10b981"
                    : stop.active ? "#3b82f6"
                      : stop.isNew ? "#f59e0b"
                        : "#cbd5e1"
                }
                stroke={
                  stop.done ? "#10b98180"
                    : stop.active ? "#3b82f680"
                      : stop.isNew ? "#f59e0b80"
                        : "#94a3b840"
                }
                strokeWidth={0.8}
              />
              {stop.done && (
                <text x={stop.x} y={stop.y + 0.8} textAnchor="middle" fill="#f8fafc" fontSize={2.5} fontWeight="bold">✓</text>
              )}
              {stop.isNew && (
                <text x={stop.x} y={stop.y + 0.8} textAnchor="middle" fill="#f8fafc" fontSize={2.2} fontWeight="bold">+</text>
              )}
            </g>
          ))}

          {/* Truck */}
          <circle cx={truckPos.x} cy={truckPos.y} r={4} fill="#3b82f6" fillOpacity={0.15}>
            <animate attributeName="r" values="3.5;5.5;3.5" dur="1.5s" repeatCount="indefinite" />
          </circle>
          <circle cx={truckPos.x} cy={truckPos.y} r={2.2} fill="#3b82f6" />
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
                ? "bg-amber-100 font-bold text-amber-700"
                : stop.active
                  ? "bg-blue-100 font-bold text-blue-700"
                  : stop.done
                    ? "text-emerald-500/70"
                    : "text-gray-400"
            } ${fullscreen ? "text-xs" : "text-[7px]"}`}>
              {stop.isNew && "⊕ "}{stop.label}
            </div>
            {stop.isNew && (
              <div className={`mt-0.5 whitespace-nowrap font-bold text-amber-600 ${fullscreen ? "text-[10px]" : "text-[6px]"}`}>
                Neuer Zwischenstopp
              </div>
            )}
            {stop.active && triggered && (
              <div className={`mt-0.5 whitespace-nowrap rounded bg-amber-100 px-1 font-bold text-amber-600 ${fullscreen ? "text-[10px]" : "text-[6px]"}`}>
                ⚠ Ladeliste geändert!
              </div>
            )}
          </div>
        ))}

        {/* Overlay panel — right side */}
        <div className={`absolute bottom-0 right-0 top-0 flex flex-col border-l border-gray-200 bg-white/90 backdrop-blur-md ${fullscreen ? "w-[30%]" : "w-[35%]"}`}>
          <div className={`flex shrink-0 items-center justify-between border-b border-gray-100 px-3 ${fullscreen ? "py-2.5" : "py-1.5"}`}>
            <span className={`font-semibold uppercase tracking-wider text-gray-400 ${fullscreen ? "text-xs" : "text-[8px]"}`}>Ladeliste</span>
            <span className={`text-gray-300 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}>Köln-Ehrenfeld</span>
          </div>

          <div className={`min-h-0 flex-1 overflow-auto ${fullscreen ? "space-y-1.5 p-3" : "space-y-1 p-1.5"}`}>
            {/* Apfelkuchen */}
            <div className={`rounded-xl border transition-all duration-300 ${fullscreen ? "p-3" : "p-1.5"} ${
              triggered ? "border-red-200 bg-red-50" : "border-gray-200 bg-gray-50"
            }`}>
              <div className="flex items-center justify-between">
                <p className={`font-semibold transition-all duration-300 ${fullscreen ? "text-sm" : "text-[9px]"} ${
                  triggered ? "text-red-400 line-through decoration-red-400" : "text-gray-800"
                }`}>100x Apfelkuchen</p>
                <span className={`font-semibold transition-colors duration-300 ${fullscreen ? "text-[10px]" : "text-[7px]"} ${
                  triggered ? "text-red-500" : "text-gray-400"
                }`}>{triggered ? "✕" : "OK"}</span>
              </div>
            </div>

            {/* Replacement */}
            <div className={`rounded-xl border border-emerald-200 bg-emerald-50 transition-all duration-300 ${fullscreen ? "p-3" : "p-1.5"} ${
              triggered ? "max-h-20 opacity-100" : "pointer-events-none max-h-0 overflow-hidden opacity-0"
            }`}>
              <div className="flex items-center justify-between">
                <p className={`font-semibold text-emerald-700 ${fullscreen ? "text-sm" : "text-[9px]"}`}>100x Kirschkuchen</p>
                <span className={`font-semibold text-emerald-500 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}>NEU</span>
              </div>
            </div>

            {[
              "60x Brezn",
              "40x Croissant",
              "25x Mohnschnecke",
              "80x Sonntagsbrötchen",
            ].map((name) => (
              <div key={name} className={`rounded-xl border border-gray-200 bg-gray-50 ${fullscreen ? "p-3" : "p-1.5"}`}>
                <div className="flex items-center justify-between">
                  <p className={`font-semibold text-gray-700 ${fullscreen ? "text-sm" : "text-[9px]"}`}>{name}</p>
                  <span className={`text-gray-400 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}>OK</span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom nav */}
          <div className={`flex shrink-0 items-center justify-around border-t border-gray-100 bg-gray-50 px-1 ${fullscreen ? "py-2.5" : "py-1"}`}>
            <button className="flex flex-col items-center gap-0.5 text-blue-500">
              <svg className={fullscreen ? "h-4 w-4" : "h-3 w-3"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>
              <span className={`font-semibold ${fullscreen ? "text-[8px]" : "text-[6px]"}`}>Route</span>
            </button>
            <button className="flex flex-col items-center gap-0.5 text-gray-400">
              <svg className={fullscreen ? "h-4 w-4" : "h-3 w-3"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
              <span className={`font-semibold ${fullscreen ? "text-[8px]" : "text-[6px]"}`}>Liste</span>
            </button>
            <button className="flex flex-col items-center gap-0.5 text-gray-400">
              <svg className={fullscreen ? "h-4 w-4" : "h-3 w-3"} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
              <span className={`font-semibold ${fullscreen ? "text-[8px]" : "text-[6px]"}`}>Chat</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
