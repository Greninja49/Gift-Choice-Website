import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { ProductGrid } from "@/components/product-grid"
import { InteractiveGlow } from "@/components/interactive-glow"
import { ContactSection } from "@/components/contact-section"

export default function Page() {
  // sample data with tags (case-insensitive grouping)
  const products = [
    {
      id: "1",
      title: "Aurora Glass Lamp",
      price: "$89",
      image: "/warm-glass-lamp.jpg",
      badge: "Bestseller",
      tags: ["Lamps", "Diwali", "Home Decor"],
    },
    {
      id: "2",
      title: "Edison Gift Bulb Set",
      price: "$49",
      image: "/edison-bulb-set.jpg",
      badge: "Gift Pick",
      tags: ["Bulbs", "Christmas", "New Year"],
    },
    {
      id: "3",
      title: "Moonlight Night Orb",
      price: "$59",
      image: "/moonlight-orb.jpg",
      badge: "New",
      tags: ["Orbs", "Eid", "Holi"],
    },
    {
      id: "4",
      title: "Neon Halo Strip",
      price: "$39",
      image: "/neon-halo-strip.jpg",
      tags: ["LED", "Navratri", "Parties"],
    },
    {
      id: "5",
      title: "CandleGlow Lantern",
      price: "$72",
      image: "/lantern-ambient.jpg",
      tags: ["Lanterns", "Diwali", "Dussehra"],
    },
    {
      id: "6",
      title: "Prism Table Light",
      price: "$110",
      image: "/prism-table-light.jpg",
      tags: ["Lamps", "Raksha Bandhan", "Karva Chauth"],
    },
  ]

  return (
    <main className="relative min-h-dvh overflow-clip bg-background text-foreground">
      <InteractiveGlow />
      <Navbar />
      <Hero />
      <section
        id="showcase"
        aria-label="Showcase"
        className="relative mx-auto max-w-7xl scroll-mt-24 px-4 pb-24 pt-10 sm:px-6 lg:px-8"
      >
        <header className="mb-6 flex items-baseline justify-between">
          <h2 className="text-pretty text-2xl font-semibold tracking-tight md:text-3xl">Curated lighting gifts</h2>
          <p className="text-muted-foreground text-sm md:text-base">Hand-picked, ready to gift</p>
        </header>
        <ProductGrid products={products} />
      </section>
      <ContactSection />
      <footer className="border-t border-border/60 bg-card/50">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 text-sm text-muted-foreground">
          © {new Date().getFullYear()} Gift Choice · Light up someone’s day · Delhi, India
        </div>
      </footer>
    </main>
  )
}
