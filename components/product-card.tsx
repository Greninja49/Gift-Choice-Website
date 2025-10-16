"use client"

import type React from "react"

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import Image from "next/image"
import { cn } from "@/lib/utils"

type Props = {
  image: string
  title: string
  price: string
  badge?: string
}

export function ProductCard({ image, title, price, badge }: Props) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rx = useTransform(y, [-50, 50], [8, -8])
  const ry = useTransform(x, [-50, 50], [-8, 8])
  const s = useSpring(1, { stiffness: 150, damping: 12, mass: 0.2 })

  function onMove(e: React.PointerEvent) {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    const px = e.clientX - rect.left - rect.width / 2
    const py = e.clientY - rect.top - rect.height / 2
    x.set(px / 4)
    y.set(py / 4)
    s.set(1.02)
  }
  function onLeave() {
    x.set(0)
    y.set(0)
    s.set(1)
  }

  return (
    <motion.article
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onPointerDown={onMove}
      style={{ rotateX: rx, rotateY: ry, scale: s }}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border/60 bg-card shadow-sm",
        "transition-[box-shadow] duration-300 hover:shadow-[0_0_0_1px_var(--color-border),0_22px_40px_-24px_color-mix(in_oklch,var(--color-primary)_35%,transparent)]",
      )}
    >
      {badge ? (
        <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-primary px-2 py-1 text-[10px] font-medium text-primary-foreground shadow">
          {badge}
        </span>
      ) : null}
      <div className="relative w-full overflow-hidden">
        {/* aspect ratio wrapper ensures any image aspect fits via object-cover */}
        <div className="relative aspect-[4/5] w-full">
          <Image
            src={image || "/placeholder.svg"}
            alt={title}
            fill
            sizes="(max-width:768px) 100vw, (max-width:1200px) 33vw, 25vw"
            className="object-cover"
            priority={false}
          />
          {/* glossy sweep on hover */}
          <div
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "linear-gradient(70deg, transparent 40%, color-mix(in oklch, var(--color-primary) 12%, transparent) 50%, transparent 62%)",
            }}
          />
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 p-3">
        <div>
          <h3 className="text-sm font-medium">{title}</h3>
          <p className="text-xs text-muted-foreground">{price}</p>
        </div>
        <button
          className="rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground shadow-sm hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
          aria-label={`Gift ${title}`}
          onClick={() => {
            const el = document.getElementById("contact")
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
          }}
        >
          Gift it
        </button>
      </div>
    </motion.article>
  )
}
