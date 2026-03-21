import type { Phase } from "@/hooks/useDominoEffect";

interface Props {
  phase: Phase;
  triggerDominoEffect: () => void;
  fullscreen?: boolean;
}

export function LaderampeTile({
  phase,
  triggerDominoEffect,
  fullscreen,
}: Props) {
  const outer = fullscreen
    ? "relative flex h-screen flex-col overflow-hidden bg-[hsl(160,20%,5%)]"
    : "relative flex min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-gray-900/80";

  const sz = fullscreen ? "text-sm" : "text-[10px]";
  const szLg = fullscreen ? "text-base" : "text-xs";
  const szSm = fullscreen ? "text-xs" : "text-[9px]";
  const pad = fullscreen ? "p-4" : "p-2.5";

  return (
    <div className={outer}>
      {/* Header bar */}
      <div
        className={`flex shrink-0 items-center justify-between border-b border-white/10 px-4 ${fullscreen ? "py-3" : "py-1.5"}`}
      >
        <div className="flex items-center gap-3">
          {/* Profile avatar */}
          <div
            className={`flex shrink-0 items-center justify-center rounded-full bg-amber-500/20 ring-2 ring-amber-500/30 ${fullscreen ? "h-10 w-10" : "h-6 w-6"}`}
          >
            <span className={fullscreen ? "text-lg" : "text-xs"}>👷</span>
          </div>
          <div>
            <span
              className={`font-bold uppercase tracking-wider text-white/60 ${sz}`}
            >
              Laderampe / Wareneingang
            </span>
            <p
              className={`text-white/30 ${fullscreen ? "text-[10px]" : "text-[8px]"}`}
            >
              Thomas K. · Schicht A · Tor 2
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* Temp / zone indicator */}
          <div
            className={`flex items-center gap-1 rounded-full bg-blue-500/10 font-mono font-bold text-blue-400 ${fullscreen ? "px-3 py-1 text-xs" : "px-2 py-0.5 text-[8px]"}`}
          >
            <svg
              className={fullscreen ? "h-3.5 w-3.5" : "h-2.5 w-2.5"}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126z"
              />
            </svg>
            2–4°C
          </div>
          <span
            className={`rounded-full font-bold uppercase transition-colors duration-300 ${
              fullscreen ? "px-3 py-1 text-xs" : "px-2 py-0.5 text-[9px]"
            } ${phase === "triggered" ? "bg-red-500/20 text-red-400" : "bg-emerald-500/20 text-emerald-400"}`}
          >
            {phase === "triggered" ? "Alert" : "Bereit"}
          </span>
        </div>
      </div>

      {/* Main content — two-column: left voice cockpit, right deliveries */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Processing overlay */}
        {phase === "processing" && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-900/90 backdrop-blur-sm">
            <div className="text-center">
              <div
                className={`mx-auto animate-spin rounded-full border-4 border-[hsl(72,100%,62%)]/30 border-t-[hsl(72,100%,62%)] ${fullscreen ? "mb-6 h-16 w-16" : "mb-3 h-10 w-10"}`}
              />
              <p
                className={`font-bold text-[hsl(72,100%,62%)] ${fullscreen ? "text-2xl" : "text-base"}`}
              >
                Verarbeite Voice-Command...
              </p>
              <p className={`mt-1 text-white/40 ${sz}`}>
                KI analysiert Sprachbefehl
              </p>
            </div>
          </div>
        )}

        {/* Left: Voice cockpit */}
        <div
          className={`flex w-2/5 flex-col items-center justify-center border-r border-white/10 ${fullscreen ? "gap-6 p-8" : "gap-2 p-3"}`}
        >
          {/* Mic button */}
          <button
            onClick={triggerDominoEffect}
            disabled={phase !== "idle"}
            className={`group relative flex shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
              fullscreen ? "h-28 w-28" : "h-14 w-14"
            } ${
              phase === "idle"
                ? "bg-amber-500/10 ring-2 ring-amber-500/20 hover:bg-amber-500/20 hover:shadow-[0_0_40px_rgba(245,158,11,0.15)]"
                : "bg-white/5 opacity-50"
            }`}
          >
            {/* <span
              className={`transition-transform duration-200 group-hover:scale-110 ${fullscreen ? "text-5xl" : "text-xl"}`}
            >
              🎙️
            </span> */}
          </button>

          {/* Quick actions */}
          {/* <div className={`flex w-full flex-col ${fullscreen ? "gap-2 px-4" : "gap-1"}`}>
            {[
              { icon: "📋", label: "Scan Lieferschein" },
              { icon: "📸", label: "Foto Mängel" },
              { icon: "⚖️", label: "Waage prüfen" },
            ].map((action) => (
              <button key={action.label} className={`flex items-center rounded-lg border border-white/10 bg-white/[0.03] text-white/50 transition hover:bg-white/[0.06] hover:text-white/70 ${
                fullscreen ? "gap-3 px-4 py-2.5" : "gap-1.5 px-2 py-1"
              }`}>
                <span className={fullscreen ? "text-base" : "text-[10px]"}>{action.icon}</span>
                <span className={`font-medium ${fullscreen ? "text-xs" : "text-[8px]"}`}>{action.label}</span>
              </button>
            ))}
          </div> */}
        </div>

        {/* Right: Delivery queue */}
        <div className="flex min-h-0 w-3/5 flex-col">
          <div
            className={`flex shrink-0 items-center justify-between border-b border-white/5 bg-white/[0.02] px-3 ${fullscreen ? "py-3" : "py-1.5"}`}
          >
            <span
              className={`font-bold uppercase tracking-wider text-white/30 ${szSm}`}
            >
              Anstehende Lieferungen
            </span>
            <span className={`font-mono text-white/20 ${szSm}`}>Tor 2</span>
          </div>

          <div
            className={`min-h-0 flex-1 overflow-auto ${fullscreen ? "space-y-3 p-4" : "space-y-1.5 p-2"}`}
          >
            {/* Delivery 1 — the domino item */}
            <div
              className={`rounded-lg border transition-all duration-300 ${pad} ${
                phase === "triggered"
                  ? "border-red-500/40 bg-red-500/10"
                  : "border-white/10 bg-white/5"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded bg-amber-500/20 px-1 font-mono font-bold text-amber-400 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}
                    >
                      LF-2041
                    </span>
                    <span
                      className={`text-white/25 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}
                    >
                      04:00 Uhr
                    </span>
                  </div>
                  <p
                    className={`mt-1 font-bold transition-colors duration-300 ${szLg} ${phase === "triggered" ? "text-red-400" : "text-white"}`}
                  >
                    {phase === "triggered"
                      ? "Äpfel (Müller) — ANNAHME VERWEIGERT"
                      : "50kg Äpfel (Müller)"}
                  </p>
                  <p
                    className={`${szSm} ${phase === "triggered" ? "font-semibold text-red-400/80" : "text-white/40"}`}
                  >
                    {phase === "triggered"
                      ? "Grund: Schimmelbefall festgestellt"
                      : "Kühlware · Rampe B · Palette"}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full font-bold transition-colors duration-300 ${fullscreen ? "px-3 py-1 text-xs" : "px-2 py-0.5 text-[9px]"} ${
                    phase === "triggered"
                      ? "bg-red-500/20 text-red-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }`}
                >
                  {phase === "triggered" ? "ABGELEHNT" : "Ausstehend"}
                </span>
              </div>
            </div>

            {/* Delivery 2 */}
            <div
              className={`rounded-lg border border-white/10 bg-white/5 ${pad}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded bg-amber-500/20 px-1 font-mono font-bold text-amber-400 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}
                    >
                      LF-2042
                    </span>
                    <span
                      className={`text-white/25 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}
                    >
                      05:30 Uhr
                    </span>
                  </div>
                  <p className={`mt-1 font-bold text-white ${szLg}`}>
                    20kg Kirschen (Weber)
                  </p>
                  <p className={`text-white/40 ${szSm}`}>
                    Kühlware · Rampe B · Kiste
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full bg-yellow-500/20 font-bold text-yellow-400 ${fullscreen ? "px-3 py-1 text-xs" : "px-2 py-0.5 text-[9px]"}`}
                >
                  Ausstehend
                </span>
              </div>
            </div>

            {/* Delivery 3 */}
            <div
              className={`rounded-lg border border-white/10 bg-white/5 ${pad}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded bg-amber-500/20 px-1 font-mono font-bold text-amber-400 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}
                    >
                      LF-2043
                    </span>
                    <span
                      className={`text-white/25 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}
                    >
                      06:15 Uhr
                    </span>
                  </div>
                  <p className={`mt-1 font-bold text-white ${szLg}`}>
                    200kg Bio Dinkelmehl (Schuster)
                  </p>
                  <p className={`text-white/40 ${szSm}`}>
                    Trockenware · Rampe A · Palette
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full bg-yellow-500/20 font-bold text-yellow-400 ${fullscreen ? "px-3 py-1 text-xs" : "px-2 py-0.5 text-[9px]"}`}
                >
                  Ausstehend
                </span>
              </div>
            </div>

            {/* Delivery 4 — already done */}
            <div
              className={`rounded-lg border border-white/10 bg-white/5 opacity-50 ${pad}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded bg-white/10 px-1 font-mono font-bold text-white/30 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}
                    >
                      LF-2040
                    </span>
                    <span
                      className={`text-white/20 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}
                    >
                      03:30 Uhr
                    </span>
                  </div>
                  <p className={`mt-1 font-bold text-white/40 ${szLg}`}>
                    100kg Weizenmehl T550 (Mühle Braun)
                  </p>
                  <p className={`text-white/30 ${szSm}`}>
                    Trockenware · Rampe A · Palette
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full bg-white/10 font-bold text-white/30 ${fullscreen ? "px-3 py-1 text-xs" : "px-2 py-0.5 text-[9px]"}`}
                >
                  Geprüft ✓
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
