import type { Phase } from "@/hooks/useDominoEffect";

interface Props {
  phase: Phase;
  triggerDominoEffect: () => void;
  fullscreen?: boolean;
}

export function LaderampeTile({
  phase,
  fullscreen,
}: Props) {
  const outer = fullscreen
    ? "relative flex h-screen flex-col overflow-hidden bg-gray-50"
    : "relative flex min-h-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm";

  const sz = fullscreen ? "text-sm" : "text-[10px]";
  const szLg = fullscreen ? "text-base" : "text-xs";
  const szSm = fullscreen ? "text-xs" : "text-[9px]";
  const pad = fullscreen ? "p-4" : "p-2.5";

  return (
    <div className={outer}>
      {/* Header */}
      <div
        className={`flex shrink-0 items-center justify-between border-b border-gray-100 px-4 ${fullscreen ? "py-3" : "py-2"}`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`flex shrink-0 items-center justify-center rounded-full bg-amber-100 ${fullscreen ? "h-10 w-10" : "h-7 w-7"}`}
          >
            <span className={fullscreen ? "text-lg" : "text-sm"}>👷</span>
          </div>
          <div>
            <span className={`font-semibold text-gray-800 ${sz}`}>
              Laderampe / Wareneingang
            </span>
            <p className={`text-gray-400 ${fullscreen ? "text-[10px]" : "text-[8px]"}`}>
              Thomas K. · Schicht A · Tor 2
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div
            className={`flex items-center gap-1 rounded-full bg-blue-50 font-mono font-semibold text-blue-500 ${fullscreen ? "px-3 py-1 text-xs" : "px-2 py-0.5 text-[8px]"}`}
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
            className={`rounded-full font-semibold transition-colors duration-300 ${
              fullscreen ? "px-3 py-1 text-xs" : "px-2 py-0.5 text-[9px]"
            } ${phase === "triggered" ? "bg-red-100 text-red-600" : "bg-emerald-100 text-emerald-600"}`}
          >
            {phase === "triggered" ? "Alert" : "Bereit"}
          </span>
        </div>
      </div>

      {/* Main content */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Processing overlay */}
        {phase === "processing" && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/90 backdrop-blur-sm">
            <div className="text-center">
              <div
                className={`mx-auto animate-spin rounded-full border-4 border-gray-200 border-t-amber-500 ${fullscreen ? "mb-6 h-16 w-16" : "mb-3 h-10 w-10"}`}
              />
              <p className={`font-bold text-gray-800 ${fullscreen ? "text-2xl" : "text-base"}`}>
                Verarbeite Voice-Command...
              </p>
              <p className={`mt-1 text-gray-400 ${sz}`}>KI analysiert Sprachbefehl</p>
            </div>
          </div>
        )}

        {/* Left: Voice cockpit placeholder */}
        <div
          className={`flex w-2/5 flex-col items-center justify-center border-r border-gray-100 ${fullscreen ? "gap-6 p-8" : "gap-2 p-3"}`}
        >
          {/* mic button intentionally removed */}
        </div>

        {/* Right: Delivery queue */}
        <div className="flex min-h-0 w-3/5 flex-col">
          <div
            className={`flex shrink-0 items-center justify-between border-b border-gray-100 bg-gray-50 px-3 ${fullscreen ? "py-3" : "py-1.5"}`}
          >
            <span className={`font-semibold uppercase tracking-wider text-gray-400 ${szSm}`}>
              Anstehende Lieferungen
            </span>
            <span className={`font-mono text-gray-300 ${szSm}`}>Tor 2</span>
          </div>

          <div
            className={`min-h-0 flex-1 overflow-auto ${fullscreen ? "space-y-3 p-4" : "space-y-1.5 p-2"}`}
          >
            {/* Delivery 1 — domino item */}
            <div
              className={`rounded-xl border transition-all duration-300 ${pad} ${
                phase === "triggered"
                  ? "border-red-200 bg-red-50"
                  : "border-gray-200 bg-white"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded bg-amber-100 px-1 font-mono font-bold text-amber-600 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}
                    >
                      LF-2041
                    </span>
                    <span className={`text-gray-400 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}>
                      04:00 Uhr
                    </span>
                  </div>
                  <p
                    className={`mt-1 font-semibold transition-colors duration-300 ${szLg} ${phase === "triggered" ? "text-red-600" : "text-gray-800"}`}
                  >
                    {phase === "triggered"
                      ? "Äpfel (Müller) — ANNAHME VERWEIGERT"
                      : "50kg Äpfel (Müller)"}
                  </p>
                  <p
                    className={`${szSm} ${phase === "triggered" ? "font-semibold text-red-500" : "text-gray-400"}`}
                  >
                    {phase === "triggered"
                      ? "Grund: Schimmelbefall festgestellt"
                      : "Kühlware · Rampe B · Palette"}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full font-semibold transition-colors duration-300 ${fullscreen ? "px-3 py-1 text-xs" : "px-2 py-0.5 text-[9px]"} ${
                    phase === "triggered"
                      ? "bg-red-100 text-red-600"
                      : "bg-amber-100 text-amber-600"
                  }`}
                >
                  {phase === "triggered" ? "ABGELEHNT" : "Ausstehend"}
                </span>
              </div>
            </div>

            {/* Delivery 2 */}
            <div className={`rounded-xl border border-gray-200 bg-white ${pad}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className={`rounded bg-amber-100 px-1 font-mono font-bold text-amber-600 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}>
                      LF-2042
                    </span>
                    <span className={`text-gray-400 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}>
                      05:30 Uhr
                    </span>
                  </div>
                  <p className={`mt-1 font-semibold text-gray-800 ${szLg}`}>20kg Kirschen (Weber)</p>
                  <p className={`text-gray-400 ${szSm}`}>Kühlware · Rampe B · Kiste</p>
                </div>
                <span className={`shrink-0 rounded-full bg-amber-100 font-semibold text-amber-600 ${fullscreen ? "px-3 py-1 text-xs" : "px-2 py-0.5 text-[9px]"}`}>
                  Ausstehend
                </span>
              </div>
            </div>

            {/* Delivery 3 */}
            <div className={`rounded-xl border border-gray-200 bg-white ${pad}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className={`rounded bg-amber-100 px-1 font-mono font-bold text-amber-600 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}>
                      LF-2043
                    </span>
                    <span className={`text-gray-400 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}>
                      06:15 Uhr
                    </span>
                  </div>
                  <p className={`mt-1 font-semibold text-gray-800 ${szLg}`}>200kg Bio Dinkelmehl (Schuster)</p>
                  <p className={`text-gray-400 ${szSm}`}>Trockenware · Rampe A · Palette</p>
                </div>
                <span className={`shrink-0 rounded-full bg-amber-100 font-semibold text-amber-600 ${fullscreen ? "px-3 py-1 text-xs" : "px-2 py-0.5 text-[9px]"}`}>
                  Ausstehend
                </span>
              </div>
            </div>

            {/* Delivery 4 — done */}
            <div className={`rounded-xl border border-gray-100 bg-gray-50 opacity-60 ${pad}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className={`rounded bg-gray-200 px-1 font-mono font-bold text-gray-400 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}>
                      LF-2040
                    </span>
                    <span className={`text-gray-300 ${fullscreen ? "text-[10px]" : "text-[7px]"}`}>
                      03:30 Uhr
                    </span>
                  </div>
                  <p className={`mt-1 font-semibold text-gray-400 ${szLg}`}>100kg Weizenmehl T550 (Mühle Braun)</p>
                  <p className={`text-gray-300 ${szSm}`}>Trockenware · Rampe A · Palette</p>
                </div>
                <span className={`shrink-0 rounded-full bg-emerald-100 font-semibold text-emerald-600 ${fullscreen ? "px-3 py-1 text-xs" : "px-2 py-0.5 text-[9px]"}`}>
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
