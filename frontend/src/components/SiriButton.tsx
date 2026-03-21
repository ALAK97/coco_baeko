import { useState } from "react"
import "./SiriButton.css"

export function SiriButton() {
  const [active, setActive] = useState(false)

  return (
    <button
      onClick={() => setActive((prev) => !prev)}
      className={`siri-button ${active ? "siri-button--active" : ""}`}
      aria-label={active ? "Deactivate assistant" : "Activate assistant"}
    >
      {/* Animated glow rings (visible when active) */}
      <span className="siri-ring siri-ring--1" />
      <span className="siri-ring siri-ring--2" />
      <span className="siri-ring siri-ring--3" />

      {/* Core orb */}
      <span className="siri-orb" />
    </button>
  )
}
