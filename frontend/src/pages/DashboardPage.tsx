import { Link } from "react-router"
import { useDominoEffect } from "@/hooks/useDominoEffect"
import { LaderampeTile } from "@/components/dashboard/LaderampeTile"
import { BackstubeTile } from "@/components/dashboard/BackstubeTile"
import { LogistikTile } from "@/components/dashboard/LogistikTile"
import { FilialeTile } from "@/components/dashboard/FilialeTile"

export function DashboardPage() {
  const t1 = useDominoEffect({ triggerKey: "1", delay: 3000 })
  const t2 = useDominoEffect({ triggerKey: "2" })
  const t3 = useDominoEffect({ triggerKey: "3" })
  const t4 = useDominoEffect({ triggerKey: "4" })

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-gray-100">
      {/* 2x2 Grid */}
      <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-[1fr_1fr] gap-3 p-3">
        <Link to="/dashboard/laderampe" className="min-h-0 [&>div]:h-full">
          <LaderampeTile phase={t1.phase} triggerDominoEffect={t1.triggerDominoEffect} />
        </Link>
        <Link to="/dashboard/backstube" className="min-h-0 [&>div]:h-full">
          <BackstubeTile phase={t2.phase} />
        </Link>
        <Link to="/dashboard/logistik" className="min-h-0 [&>div]:h-full">
          <LogistikTile phase={t3.phase} syncCount={t3.syncCount} />
        </Link>
        <Link to="/dashboard/filiale" className="min-h-0 [&>div]:h-full">
          <FilialeTile phase={t4.phase} />
        </Link>
      </div>
    </div>
  )
}
