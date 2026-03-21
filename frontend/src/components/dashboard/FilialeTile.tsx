import type { Phase } from "@/hooks/useDominoEffect"

interface Props {
  phase: Phase
  fullscreen?: boolean
}

export function FilialeTile({ phase, fullscreen }: Props) {
  const outer = fullscreen
    ? "relative flex h-screen flex-col overflow-hidden bg-[hsl(160,20%,5%)]"
    : "relative flex min-h-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-gray-900/80"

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
      <div className={`shrink-0 overflow-hidden border-b border-red-500/30 bg-red-500/10 px-4 transition-all duration-300 ${
        phase === "triggered" ? "max-h-16 py-2 opacity-100" : "max-h-0 py-0 opacity-0"
      }`}>
        <p className={`text-center font-bold text-red-400 ${fullscreen ? "text-sm" : "text-[10px]"}`}>
          WICHTIG: Apfelkuchen storniert. Bitte Preisschilder auf Kirschkuchen ändern!
        </p>
      </div>

      <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-1.5">
        <div className="flex items-center gap-2">
          <span className={fullscreen ? "text-xl" : "text-sm"}>💶</span>
          <span className={`font-bold uppercase tracking-wider text-white/60 ${fullscreen ? "text-sm" : "text-[10px]"}`}>
            Filiale / POS-Kasse
          </span>
        </div>
        <span className={`font-bold uppercase text-white/30 ${fullscreen ? "text-xs" : "text-[9px]"}`}>Touchscreen</span>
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
                  ? "border-emerald-500/40 bg-emerald-500/10 shadow-[0_0_20px_rgba(16,185,129,0.15)]"
                  : i === 3
                    ? "border-[hsl(72,100%,62%)]/30 bg-[hsl(72,100%,62%)]/10"
                    : "border-white/10 bg-white/5 hover:bg-white/10"
              }`}
            >
              <span className={`font-bold transition-colors duration-300 ${
                fullscreen ? "text-xl" : "text-sm"
              } ${i === 3 && phase === "triggered" ? "text-emerald-400" : "text-white"}`}>
                {product.name}
              </span>
              <span className={`font-mono transition-colors duration-300 ${
                fullscreen ? "mt-1 text-sm" : "mt-0.5 text-[10px]"
              } ${i === 3 && phase === "triggered" ? "text-emerald-400/70" : "text-white/40"}`}>
                {product.price}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
