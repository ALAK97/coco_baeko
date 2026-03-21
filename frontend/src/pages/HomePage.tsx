import { useEffect, useState } from "react"
import { Link } from "react-router"

export function HomePage() {
  const [status, setStatus] = useState<string>("loading...")

  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus("Backend nicht erreichbar"))
  }, [])

  return (
    <div className="flex min-h-[calc(100vh-73px)] flex-col justify-center px-8 lg:px-16">
      <div className="max-w-3xl space-y-8">
        {/* Date line */}
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[hsl(72,100%,62%)]">
          20.–22. März 2026 · Köln · 10.000 € Preispool
        </p>

        {/* Headline */}
        <h1 className="text-5xl font-extrabold uppercase leading-[1.1] tracking-tight text-white md:text-7xl">
          Gemeinsam Lösungen für das{" "}
          <span className="text-pink-500">backende Handwerk</span>{" "}
          entwickeln
        </h1>

        {/* Sub text */}
        <p className="max-w-xl text-lg leading-relaxed text-white/70">
          Der BÄKO-Hackathon 2026 bringt Menschen aus dem backenden
          Handwerk, Technologie, Design und Business zusammen. Ein
          Wochenende lang arbeiten{" "}
          <strong className="text-white">interdisziplinäre Teams</strong>{" "}
          fokussiert an praxisnahen Challenges.
        </p>

        {/* CTA area */}
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            to="/dashboard"
            className="rounded-full bg-[hsl(72,100%,62%)] px-8 py-3 text-base font-bold text-gray-900 transition hover:bg-[hsl(72,100%,55%)] hover:shadow-[0_0_24px_rgba(190,255,60,0.3)]"
          >
            Zum Dashboard
          </Link>
          <span className="text-sm text-white/40">Nur noch wenige Plätze</span>
        </div>

        {/* Status badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur">
          <span
            className={`h-2 w-2 rounded-full ${
              status === "loading..."
                ? "bg-yellow-400 animate-pulse"
                : status === "Backend nicht erreichbar"
                  ? "bg-red-400"
                  : "bg-emerald-400"
            }`}
          />
          <span className="font-mono text-xs text-white/60">
            Backend: {status}
          </span>
        </div>
      </div>

      {/* Team label */}
      <p className="absolute bottom-8 right-8 text-xs font-medium uppercase tracking-widest text-white/20 lg:right-16">
        Gruppe CoCo
      </p>
    </div>
  )
}
