import { Link, useLocation } from "react-router"

const links = [
  { to: "/", label: "Home" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/rezepte", label: "Rezepte" },
  { to: "/filialen", label: "Filialen" },
]

export function Navbar() {
  const { pathname } = useLocation()

  return (
    <nav className="relative z-10 flex items-center justify-between border-b border-white/10 px-8 py-4 lg:px-16">
      <Link to="/" className="flex items-center gap-3">
        <span className="text-2xl font-bold tracking-tight text-white">
          BÄKO<span className="text-pink-500">.</span>
        </span>
        <span className="text-sm font-medium text-white/60">Hackathon</span>
      </Link>

      <div className="hidden items-center gap-1 md:flex">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
              pathname === link.to
                ? "bg-white/10 text-white"
                : "text-white/60 hover:bg-white/5 hover:text-white"
            }`}
          >
            {link.label}
          </Link>
        ))}
        <button className="ml-4 rounded-full bg-[hsl(72,100%,62%)] px-6 py-2 text-sm font-semibold text-gray-900 transition hover:bg-[hsl(72,100%,55%)]">
          Jetzt anmelden
        </button>
      </div>
    </nav>
  )
}
