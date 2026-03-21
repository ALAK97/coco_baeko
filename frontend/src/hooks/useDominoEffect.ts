import { useCallback, useEffect, useState } from "react"

export type Phase = "idle" | "processing" | "triggered"

interface Options {
  triggerKey?: string
  delay?: number // processing duration in ms (default 1500)
}

export function useDominoEffect(opts: Options = {}) {
  const { triggerKey, delay = 1500 } = opts
  const [phase, setPhase] = useState<Phase>("idle")
  const [syncCount, setSyncCount] = useState(0)

  const triggerDominoEffect = useCallback(() => {
    if (phase !== "idle") return
    setPhase("processing")
    setTimeout(() => {
      setPhase("triggered")
      setSyncCount(0)
    }, delay)
  }, [phase, delay])

  const resetDemo = useCallback(() => {
    setPhase("idle")
    setSyncCount(0)
  }, [])

  // Keyboard trigger
  useEffect(() => {
    if (!triggerKey) return
    const handler = (e: KeyboardEvent) => {
      if (e.target !== document.body) return
      if (e.key === triggerKey) {
        e.preventDefault()
        triggerDominoEffect()
      }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [triggerDominoEffect, triggerKey])

  // Sync counter animation
  useEffect(() => {
    if (phase !== "triggered") return
    if (syncCount >= 4) return
    const timer = setTimeout(() => setSyncCount((c) => c + 1), 400)
    return () => clearTimeout(timer)
  }, [phase, syncCount])

  return { phase, syncCount, triggerDominoEffect, resetDemo }
}
