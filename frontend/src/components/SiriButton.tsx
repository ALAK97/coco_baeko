import { useCallback, useEffect, useRef, useState } from "react"
import "./SiriButton.css"

export function SiriButton() {
  const [active, setActive] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const activate = useCallback(() => {
    if (active) return
    setActive(true)
    timerRef.current = setTimeout(() => setActive(false), 4000)
  }, [active])

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  // Key 9 trigger
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target !== document.body) return
      if (e.key === "9") {
        e.preventDefault()
        activate()
      }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [activate])

  return (
    <>
      {/* Fullscreen dark overlay */}
      <div
        className={`siri-overlay ${active ? "siri-overlay--active" : ""}`}
        onClick={() => {
          if (active) {
            setActive(false)
            if (timerRef.current) clearTimeout(timerRef.current)
          }
        }}
      />

      {/* Button */}
      <button
        onClick={activate}
        className={`siri-button ${active ? "siri-button--active" : ""}`}
        aria-label={active ? "Assistant listening" : "Activate assistant"}
      >
        <span className="siri-aurora" />
        <span className="siri-ring siri-ring--1" />
        <span className="siri-ring siri-ring--2" />
        <span className="siri-ring siri-ring--3" />
        <span className="siri-ring siri-ring--4" />
        <span className="siri-spin-border" />
        <span className="siri-orb" />

        {/* Label */}
        <span className="siri-label">Listening...</span>

        {/* Key hint */}
        {!active && <span className="siri-key-hint">9</span>}
      </button>
    </>
  )
}
