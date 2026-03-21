import { Outlet } from "react-router"
import { Navbar } from "./Navbar"

export function Layout() {
  return (
    <div className="relative min-h-screen bg-[hsl(160,20%,5%)]">
      {/* Background gradient blobs */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -right-32 top-1/4 h-[600px] w-[600px] rounded-full bg-emerald-600/20 blur-[128px]" />
        <div className="absolute -right-16 top-1/3 h-[400px] w-[400px] rounded-full bg-pink-600/15 blur-[100px]" />
        <div className="absolute bottom-0 left-1/4 h-[300px] w-[500px] rounded-full bg-emerald-700/10 blur-[80px]" />
      </div>

      <Navbar />

      <main className="relative z-10">
        <Outlet />
      </main>
    </div>
  )
}
