"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Moon, Sun } from "lucide-react"

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    const current = root.classList.contains("dark")
    setIsDark(current)
  }, [])

  function toggle() {
    const root = document.documentElement
    const next = !isDark
    root.classList.toggle("dark", next)
    setIsDark(next)
    try {
      localStorage.setItem("theme", next ? "dark" : "light")
    } catch {}
  }

  return (
    <Button
      onClick={toggle}
      variant="outline"
      className="group flex items-center gap-2 border-border/70 bg-background/60 text-foreground hover:bg-accent hover:text-accent-foreground"
      aria-pressed={isDark}
      aria-label="Toggle color theme"
    >
      {isDark ? <Sun className="size-4" aria-hidden /> : <Moon className="size-4" aria-hidden />}
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
