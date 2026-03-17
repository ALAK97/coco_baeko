import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

export function HomePage() {
  const [status, setStatus] = useState<string>("loading...")

  useEffect(() => {
    fetch("/api/health")
      .then((res) => res.json())
      .then((data) => setStatus(data.status))
      .catch(() => setStatus("Backend nicht erreichbar"))
  }, [])

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold">BÄKO Hackathon</h1>
        <p className="text-muted-foreground">Gruppe CoCo</p>
        <p className="text-sm">
          Backend Status: <span className="font-mono font-semibold">{status}</span>
        </p>
        <Button>Los geht&apos;s!</Button>
      </div>
    </div>
  )
}
