import { useCallback, useEffect, useState } from "react"

export type Phase = "idle" | "processing" | "triggered"

export function useDominoEffect() {
  const [phase, setPhase] = useState<Phase>("idle")
  const [syncCount, setSyncCount] = useState(0)

  const triggerDominoEffect = useCallback(() => {
    if (phase !== "idle") return
    setPhase("processing")
    setTimeout(() => {
      setPhase("triggered")
      setSyncCount(0)
    }, 1500)
  }, [phase])

  const resetDemo = useCallback(() => {
    setPhase("idle")
    setSyncCount(0)
  }, [])

  // Spacebar trigger
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.code === "Space" && e.target === document.body) {
        e.preventDefault()
        triggerDominoEffect()
      }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [triggerDominoEffect])

  // Sync counter animation
  useEffect(() => {
    if (phase !== "triggered") return
    if (syncCount >= 4) return
    const timer = setTimeout(() => setSyncCount((c) => c + 1), 400)
    return () => clearTimeout(timer)
  }, [phase, syncCount])

  return { phase, syncCount, triggerDominoEffect, resetDemo }
}
