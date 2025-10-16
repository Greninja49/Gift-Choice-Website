"use client";

import type React from "react";
import { ProductCard } from "./product-card";
import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState, useRef } from "react";

type Product = {
  id: string;
  title: string;
  price: string;
  image: string;
  badge?: string;
  tags?: string[];
};

function CollectionsCard({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.article
      layoutId="collections-card"
      onClick={onOpen}
      className="group relative cursor-pointer overflow-hidden rounded-xl border border-border/60 bg-card shadow-sm transition-[box-shadow,transform] duration-300 hover:shadow-[0_0_0_1px_var(--color-border),0_22px_40px_-24px_color-mix(in_oklch,var(--color-primary)_35%,transparent)] active:scale-[0.99]"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 140, damping: 18 }}
      aria-label="Browse collections"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
    >
      <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-full bg-primary px-2 py-1 text-[10px] font-medium text-primary-foreground shadow">
        Collections
      </span>
      <div className="relative aspect-[4/5] w-full">
        <div
          className="absolute inset-0"
          style={{
            background:
              "repeating-conic-gradient(from 0deg, color-mix(in oklch, var(--color-primary) 12%, transparent) 0 15deg, transparent 15deg 30deg)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/20 to-background/60" />
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "linear-gradient(70deg, transparent 40%, color-mix(in oklch, var(--color-primary) 14%, transparent) 52%, transparent 64%)",
          }}
        />
        <div className="absolute bottom-3 left-3 right-3 rounded-lg border border-border/60 bg-background/70 p-3 backdrop-blur">
          <h3 className="text-sm font-semibold">Browse collections</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Tap to expand categories and see products
          </p>
        </div>
      </div>
    </motion.article>
  );
}

function groupByTag(products: Product[]) {
  const map = new Map<string, { label: string; items: Product[] }>();
  for (const p of products) {
    const tags = p.tags ?? [];
    for (const t of tags) {
      const key = t.toLowerCase();
      if (!map.has(key)) {
        const label = t.replace(
          /\w\S*/g,
          (w) => w[0].toUpperCase() + w.slice(1).toLowerCase()
        );
        map.set(key, { label, items: [] });
      }
      map.get(key)!.items.push(p);
    }
  }
  return Array.from(map.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([key, val]) => ({ key, ...val }));
}

function getTagImage(tag: string) {
  const key = tag.trim().toLowerCase();
  const q = encodeURIComponent(`${tag} festival lights gifting photo`);
  const byTag: Record<string, string> = {
    diwali: `/placeholder.svg?height=800&width=640&query=diwali diyas string lights gifting`,
    holi: `/placeholder.svg?height=800&width=640&query=holi colorful lights gifting`,
    eid: `/placeholder.svg?height=800&width=640&query=eid lantern crescent lights gifting`,
    christmas: `/placeholder.svg?height=800&width=640&query=christmas tree fairy lights gifting`,
    "new year": `/placeholder.svg?height=800&width=640&query=new year party neon lights gifting`,
    navratri: `/placeholder.svg?height=800&width=640&query=navratri festive lights garba gifting`,
    dussehra: `/placeholder.svg?height=800&width=640&query=dussehra festive lights gifting`,
    "raksha bandhan": `/placeholder.svg?height=800&width=640&query=raksha bandhan rakhis soft lights gifting`,
    "karva chauth": `/placeholder.svg?height=800&width=640&query=karva chauth lantern warm lights gifting`,
    parties: `/placeholder.svg?height=800&width=640&query=party led neon lights gifting`,
  };
  return byTag[key] ?? `/placeholder.svg?height=800&width=640&query=${q}`;
}

// ✅ Updated version — no drag, smooth horizontal scroll only on hover when collections open
function useHorizontalScroll(collectionsOpen: boolean) {
  const ref = useRef<HTMLDivElement>(null);

  const onWheel: React.WheelEventHandler<HTMLDivElement> = (e) => {
    const el = ref.current;
    if (!el) return;
    if (collectionsOpen && window.innerWidth >= 1024) {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        el.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    }
  };

  const onMouseEnter = () => {
    if (collectionsOpen && window.innerWidth >= 1024) {
      document.body.style.overflow = "hidden";
    }
  };

  const onMouseLeave = () => {
    document.body.style.overflow = "";
  };

  const onKeyDown: React.KeyboardEventHandler<HTMLDivElement> = (e) => {
    const el = ref.current;
    if (!el) return;
    if (collectionsOpen) {
      if (e.key === "ArrowRight")
        el.scrollBy({ left: 200, behavior: "smooth" });
      else if (e.key === "ArrowLeft")
        el.scrollBy({ left: -200, behavior: "smooth" });
    }
  };

  return {
    ref,
    onWheel,
    onMouseEnter,
    onMouseLeave,
    onKeyDown,
  };
}

export function ProductGrid({ products }: { products: Product[] }) {
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const tags = useMemo(() => groupByTag(products), [products]);
  const tagsScroll = useHorizontalScroll(collectionsOpen);
  const productsScroll = useHorizontalScroll(collectionsOpen);

  const openCollections = () => setCollectionsOpen(true);
  const closeCollections = () => {
    setActiveTag(null);
    setCollectionsOpen(false);
    document.body.style.overflow = ""; // restore on close
  };

  const activeCollection = useMemo(
    () => (activeTag ? tags.find((t) => t.key === activeTag) : undefined),
    [activeTag, tags]
  );

  return (
    <>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.12 }}
        variants={{
          hidden: { opacity: 0, y: 20 },
          show: {
            opacity: 1,
            y: 0,
            transition: { staggerChildren: 0.06, delayChildren: 0.05 },
          },
        }}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3"
        id="showcase"
      >
        <AnimatePresence initial={false} mode="popLayout">
          {!collectionsOpen ? (
            <motion.div key="collections-compact" layoutId="collections-card">
              <CollectionsCard onOpen={openCollections} />
            </motion.div>
          ) : (
            <motion.article
              key="collections-expanded"
              layoutId="collections-card"
              className="col-span-1 sm:col-span-2 md:col-span-3 overflow-hidden rounded-xl border border-border/60 bg-card shadow-sm"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 1 }}
              transition={{ type: "spring", stiffness: 140, damping: 20 }}
              aria-label={
                activeCollection
                  ? `Products in ${activeCollection.label}`
                  : "Collections"
              }
            >
              <div className="flex items-center justify-between border-b border-border/60 p-3 sm:p-4">
                <div className="flex items-center gap-2">
                  <div className="size-6 rounded-md bg-primary/15" />
                  <h3 className="text-sm font-semibold">
                    {activeCollection ? activeCollection.label : "Collections"}
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  {activeCollection && (
                    <button
                      className="rounded-md border border-border/60 bg-background px-2 py-1 text-xs hover:bg-muted/60"
                      onClick={() => setActiveTag(null)}
                    >
                      Back
                    </button>
                  )}
                  <button
                    className="rounded-md border border-border/60 bg-background px-2 py-1 text-xs hover:bg-muted/60"
                    onClick={closeCollections}
                  >
                    Close
                  </button>
                </div>
              </div>

              <div className="relative">
                <AnimatePresence mode="wait" initial={false}>
                  {!activeCollection ? (
                    <motion.div
                      key="tags-view"
                      initial={{ x: 16, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: -16, opacity: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 22,
                      }}
                      ref={tagsScroll.ref}
                      onWheel={tagsScroll.onWheel}
                      onMouseEnter={tagsScroll.onMouseEnter}
                      onMouseLeave={tagsScroll.onMouseLeave}
                      onKeyDown={tagsScroll.onKeyDown}
                      tabIndex={0}
                      className="overflow-x-auto no-scrollbar touch-pan-x overscroll-x-contain select-none cursor-default lg:cursor-auto"
                      role="listbox"
                      aria-orientation="horizontal"
                      aria-label="Collections"
                    >
                      <div className="mx-3 my-4 flex min-w-full snap-x snap-mandatory gap-3 sm:mx-4 sm:gap-4">
                        {tags.length === 0 ? (
                          <div className="p-6 text-sm text-muted-foreground">
                            No collections found.
                          </div>
                        ) : (
                          tags.map((t) => (
                            <button
                              key={t.key}
                              onClick={() => setActiveTag(t.key)}
                              className="group relative inline-flex w-56 flex-none snap-start overflow-hidden rounded-xl border border-border/60 bg-card text-left shadow-sm transition-[box-shadow,transform] duration-300 hover:shadow-[0_0_0_1px_var(--color-border),0_22px_40px_-24px_color-mix(in_oklch,var(--color-primary)_35%,transparent)] active:scale-[0.99]"
                              aria-label={`Open ${t.label}`}
                            >
                              <div className="relative aspect-[4/5] w-full">
                                <img
                                  src={
                                    getTagImage(t.label) || "/placeholder.svg"
                                  }
                                  alt={`${t.label} gifting`}
                                  className="absolute inset-0 h-full w-full object-cover"
                                  crossOrigin="anonymous"
                                />
                                <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/15 to-background/65" />
                                <div className="absolute bottom-3 left-3 right-3 rounded-lg border border-border/60 bg-background/75 p-3 backdrop-blur">
                                  <h4 className="text-sm font-semibold">
                                    {t.label}
                                  </h4>
                                  <p className="mt-1 text-xs text-muted-foreground">
                                    {t.items.length} items
                                  </p>
                                </div>
                              </div>
                            </button>
                          ))
                        )}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="products-view"
                      initial={{ x: 24, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: -24, opacity: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 200,
                        damping: 22,
                      }}
                      ref={productsScroll.ref}
                      onWheel={productsScroll.onWheel}
                      onMouseEnter={productsScroll.onMouseEnter}
                      onMouseLeave={productsScroll.onMouseLeave}
                      onKeyDown={productsScroll.onKeyDown}
                      tabIndex={0}
                      className="overflow-x-auto no-scrollbar touch-pan-x overscroll-x-contain select-none cursor-default lg:cursor-auto"
                      aria-orientation="horizontal"
                      aria-label={`Products in ${activeCollection.label}`}
                    >
                      <div className="mx-3 my-4 flex min-w-full snap-x snap-mandatory gap-3 sm:mx-4 sm:gap-4">
                        {activeCollection.items.map((p) => (
                          <div key={p.id} className="w-56 flex-none snap-start">
                            <ProductCard {...p} />
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.article>
          )}
        </AnimatePresence>

        {products.map((p) => (
          <motion.div
            key={p.id}
            variants={{
              hidden: { opacity: 0, y: 18 },
              show: {
                opacity: 1,
                y: 0,
                transition: { type: "spring", stiffness: 140, damping: 18 },
              },
            }}
          >
            <ProductCard {...p} />
          </motion.div>
        ))}
      </motion.div>
    </>
  );
}
