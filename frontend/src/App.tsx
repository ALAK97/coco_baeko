import { Routes, Route, Navigate } from "react-router"
import { DashboardPage } from "./pages/DashboardPage"
import { LaderampePage } from "./pages/LaderampePage"
import { BackstubePage } from "./pages/BackstubePage"
import { LogistikPage } from "./pages/LogistikPage"
import { FilialePage } from "./pages/FilialePage"
import { SiriButton } from "./components/SiriButton"

export function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/dashboard/laderampe" element={<LaderampePage />} />
        <Route path="/dashboard/backstube" element={<BackstubePage />} />
        <Route path="/dashboard/logistik" element={<LogistikPage />} />
        <Route path="/dashboard/filiale" element={<FilialePage />} />
      </Routes>
      <SiriButton />
    </>
  )
}
