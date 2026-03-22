import type { Phase } from "@/hooks/useDominoEffect"

interface Props {
  phase: Phase
  fullscreen?: boolean
}

export function FilialeTile({ phase, fullscreen }: Props) {
  const outer = fullscreen
    ? "relative flex h-screen flex-col overflow-hidden bg-gray-50"
    : "relative flex min-h-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"

  const posProducts = [
    { name: "Brötchen", price: "0,45€" },
    { name: "Vollkornbrot", price: "3,20€" },
    { name: "Croissant", price: "1,80€" },
    { name: phase === "triggered" ? "Kirschkuchen" : "Apfelkuchen", price: phase === "triggered" ? "2,80€" : "2,50€" },
    { name: "Brezn", price: "1,20€" },
    { name: "Donut", price: "1,90€" },
  ]

  return (
    <div className={outer}>
      {/* Alert banner */}
      <div className={`shrink-0 overflow-hidden border-b border-red-200 bg-red-50 px-4 transition-all duration-300 ${
        phase === "triggered" ? "max-h-16 py-2 opacity-100" : "max-h-0 py-0 opacity-0"
      }`}>
        <p className={`text-center font-semibold text-red-600 ${fullscreen ? "text-sm" : "text-[10px]"}`}>
          WICHTIG: Apfelkuchen storniert. Bitte Preisschilder auf Kirschkuchen ändern!
        </p>
      </div>

      {/* Header */}
      <div className={`flex shrink-0 items-center justify-between border-b border-gray-100 px-4 ${fullscreen ? "py-3" : "py-2"}`}>
        <div className="flex items-center gap-2">
          <div className={`flex shrink-0 items-center justify-center rounded-full bg-emerald-100 ${fullscreen ? "h-10 w-10" : "h-7 w-7"}`}>
            <span className={fullscreen ? "text-lg" : "text-sm"}>💶</span>
          </div>
          <span className={`font-semibold text-gray-800 ${fullscreen ? "text-sm" : "text-[10px]"}`}>
            Filiale / POS-Kasse
          </span>
        </div>
        <span className={`font-medium text-gray-400 ${fullscreen ? "text-xs" : "text-[9px]"}`}>Touchscreen</span>
      </div>

      <div className={`flex min-h-0 flex-1 items-center justify-center overflow-auto ${fullscreen ? "p-12" : "p-4"}`}>
        <div className={`grid grid-cols-3 ${fullscreen ? "w-full max-w-xl gap-4" : "w-full max-w-xs gap-2"}`}>
          {posProducts.map((product, i) => (
            <button
              key={i}
              className={`flex aspect-square flex-col items-center justify-center border transition-all duration-300 ${
                fullscreen ? "rounded-2xl p-4" : "rounded-xl p-2"
              } ${
                i === 3 && phase === "triggered"
                  ? "border-emerald-200 bg-emerald-50 shadow-sm"
                  : i === 3
                    ? "border-amber-200 bg-amber-50"
                    : "border-gray-200 bg-gray-50 hover:bg-gray-100"
              }`}
            >
              <span className={`font-semibold transition-colors duration-300 ${
                fullscreen ? "text-xl" : "text-sm"
              } ${i === 3 && phase === "triggered" ? "text-emerald-700" : "text-gray-800"}`}>
                {product.name}
              </span>
              <span className={`font-mono transition-colors duration-300 ${
                fullscreen ? "mt-1 text-sm" : "mt-0.5 text-[10px]"
              } ${i === 3 && phase === "triggered" ? "text-emerald-500" : "text-gray-400"}`}>
                {product.price}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
