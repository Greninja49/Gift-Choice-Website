"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 140, damping: 16 } },
}

export function Hero() {
  function scrollToId(id: string) {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <section className="relative mx-auto max-w-7xl px-4 pb-6 pt-10 sm:px-6 lg:px-8">
      <motion.div
        className="relative flex flex-col items-center text-center"
        initial="hidden"
        animate="show"
        variants={container}
      >
        <motion.div
          variants={item}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 px-3 py-1 text-xs text-muted-foreground"
        >
          Handpicked lighting gifts • Fast delivery
        </motion.div>
        <motion.h1
          variants={item}
          className="text-balance text-4xl font-bold leading-tight sm:text-5xl md:text-6xl"
          style={{
            WebkitMaskImage: "linear-gradient(180deg, rgba(0,0,0,1) 60%, rgba(0,0,0,0.5) 80%, rgba(0,0,0,1) 100%)",
          }}
        >
          Illuminate every occasion
          <span
            className="block bg-clip-text text-transparent"
            style={{ backgroundImage: "linear-gradient(90deg,var(--color-primary),var(--color-foreground))" }}
          >
            with the perfect gift
          </span>
        </motion.h1>
        <motion.p variants={item} className="mt-4 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
          From cozy lanterns to statement lamps — delight them with radiant presents that glow.
        </motion.p>
        <motion.div variants={item} className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button
            className="bg-primary text-primary-foreground hover:opacity-90"
            onClick={() => scrollToId("showcase")}
          >
            Explore gifts
          </Button>
          <Button
            variant="outline"
            className="border-border/70 text-foreground hover:bg-accent hover:text-accent-foreground bg-transparent"
            onClick={() => scrollToId("contact")}
            aria-label="Contact Gift Choice"
          >
            Contact
          </Button>
        </motion.div>
      </motion.div>
    </section>
  )
}
