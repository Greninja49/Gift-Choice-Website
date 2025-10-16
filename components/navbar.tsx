"use client";

import { ThemeToggle } from "./theme-toggle";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Navbar() {
  function scrollToId(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 14 }}
      className="sticky top-0 z-40 w-full border-b border-border/60 backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div
            aria-hidden
            className="size-6 rounded-md bg-primary shadow-[0_0_24px_var(--color-primary)] hidden md:block"
          />
          <span className="text-balance text-lg font-semibold">
            Gift Choice
          </span>
        </div>
        <nav className="flex items-center gap-2">
          <Button
            variant="ghost"
            className="text-foreground/80 hover:text-foreground"
            onClick={() => scrollToId("showcase")}
          >
            Discover
          </Button>
          <Button
            variant="ghost"
            className="text-foreground/80 hover:text-foreground"
            onClick={() => scrollToId("contact")}
            aria-label="Contact Gift Choice"
          >
            Contact
          </Button>
          <Button
            className="bg-primary text-primary-foreground hover:opacity-90"
            onClick={() => scrollToId("contact")}
          >
            Shop gifts
          </Button>
          <ThemeToggle />
        </nav>
      </div>
    </motion.header>
  );
}
