"use client"

import { useEffect } from "react"

// A motion-reactive radial glow that follows pointer/touch.
// Uses CSS variables to update a layered background without extra DOM.
export function InteractiveGlow() {
  useEffect(() => {
    const root = document.documentElement
    const handler = (e: PointerEvent) => {
      const x = e.clientX
      const y = e.clientY
      root.style.setProperty("--glow-x", `${x}px`)
      root.style.setProperty("--glow-y", `${y}px`)
    }
    window.addEventListener("pointermove", handler, { passive: true })
    window.addEventListener("pointerdown", handler, { passive: true })
    return () => {
      window.removeEventListener("pointermove", handler)
      window.removeEventListener("pointerdown", handler)
    }
  }, [])

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        background:
          "radial-gradient(240px 200px at var(--glow-x,50%) var(--glow-y,40%), color-mix(in oklch, var(--color-primary) 30%, transparent), transparent 70%), radial-gradient(800px 500px at 50% -10%, color-mix(in oklch, var(--color-primary) 12%, transparent), transparent)",
        filter: "saturate(1.1)",
      }}
    />
  )
}
