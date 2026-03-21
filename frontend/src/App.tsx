import { Routes, Route } from "react-router"
import { Layout } from "./components/Layout"
import { HomePage } from "./pages/HomePage"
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
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/dashboard/laderampe" element={<LaderampePage />} />
        <Route path="/dashboard/backstube" element={<BackstubePage />} />
        <Route path="/dashboard/logistik" element={<LogistikPage />} />
        <Route path="/dashboard/filiale" element={<FilialePage />} />
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
        </Route>
      </Routes>
      <SiriButton />
    </>
  )
}
