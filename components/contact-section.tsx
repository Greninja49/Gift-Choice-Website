"use client"

import { motion } from "framer-motion"

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-label="Contact Gift Choice"
      className="anchor-offset relative mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8"
    >
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <header className="mb-6">
          <h2 className="text-pretty text-2xl font-semibold tracking-tight md:text-3xl">Contact & Order</h2>
          <p className="mt-1 text-muted-foreground">Reach us on WhatsApp, call, or email. Store based in New Delhi.</p>
        </header>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <a
            href="https://wa.me/919876543210?text=Hi%20Gift%20Choice%2C%20I%27d%20like%20to%20order%20a%20lighting%20gift."
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-border/60 bg-card p-4 hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
          >
            <div className="text-sm font-medium">WhatsApp</div>
            <div className="text-muted-foreground text-sm">+91 98765 43210</div>
          </a>
          <a
            href="tel:+919811223344"
            className="rounded-lg border border-border/60 bg-card p-4 hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
          >
            <div className="text-sm font-medium">Phone</div>
            <div className="text-muted-foreground text-sm">+91 98112 23344</div>
          </a>
          <a
            href="mailto:hello@giftchoice.in"
            className="rounded-lg border border-border/60 bg-card p-4 hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
          >
            <div className="text-sm font-medium">Email</div>
            <div className="text-muted-foreground text-sm">hello@giftchoice.in</div>
          </a>
          <div className="rounded-lg border border-border/60 bg-card p-4">
            <div className="text-sm font-medium">Address</div>
            <div className="text-muted-foreground text-sm">Connaught Place, New Delhi, Delhi 110001, India</div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
