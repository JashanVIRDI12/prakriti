"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import ProductCard from "@/components/ProductCard/ProductCard";
import type { Product } from "@/lib/products";
import styles from "./ShopFilter.module.css";

const CATEGORIES = ["All", "Honey", "Syrups", "Preserves"] as const;
type Category = (typeof CATEGORIES)[number];

interface Props {
  products: Product[];
}

export default function ShopFilter({ products }: Props) {
  const [active, setActive] = useState<Category>("All");
  const gridRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const filtered =
    active === "All" ? products : products.filter((p) => p.category === active);

  /* Animate pill indicator to active tab */
  useEffect(() => {
    const idx = CATEGORIES.indexOf(active);
    const tab = tabRefs.current[idx];
    const pill = pillRef.current;
    if (!tab || !pill) return;
    const tabRect = tab.getBoundingClientRect();
    const parentRect = tab.parentElement!.getBoundingClientRect();
    gsap.to(pill, {
      x: tabRect.left - parentRect.left,
      width: tabRect.width,
      duration: 0.4,
      ease: "power3.inOut",
    });
  }, [active]);

  /* Animate cards out/in on filter change */
  const handleFilter = (cat: Category) => {
    if (cat === active) return;
    const grid = gridRef.current;
    if (!grid) { setActive(cat); return; }
    gsap.to(grid, {
      opacity: 0,
      y: 16,
      duration: 0.22,
      ease: "power2.in",
      onComplete: () => {
        setActive(cat);
        gsap.fromTo(
          grid,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }
        );
      },
    });
  };

  /* Stagger cards after mount / category change */
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cards = Array.from(grid.children) as HTMLElement[];
    gsap.fromTo(
      cards,
      { opacity: 0, y: 32 },
      { opacity: 1, y: 0, duration: 0.55, ease: "power3.out", stagger: 0.08 }
    );
  }, [active]);

  return (
    <>
      <div className={styles.toolbar}>
        <div className={styles.tabs} role="tablist" aria-label="Filter by category">
          {/* Sliding pill background */}
          <span className={styles.pill} ref={pillRef} aria-hidden="true" />

          {CATEGORIES.map((cat, i) => (
            <button
              key={cat}
              role="tab"
              aria-selected={active === cat}
              className={`${styles.tab} ${active === cat ? styles.tabActive : ""}`}
              ref={(el) => { tabRefs.current[i] = el; }}
              onClick={() => handleFilter(cat)}
            >
              {cat}
              {cat !== "All" && (
                <span className={styles.tabCount}>
                  {products.filter((p) => p.category === cat).length}
                </span>
              )}
            </button>
          ))}
        </div>

        <span className={styles.count}>
          {filtered.length} {filtered.length === 1 ? "piece" : "pieces"}
        </span>
      </div>

      <div className={styles.grid} ref={gridRef}>
        {filtered.map((product) => (
          <ProductCard key={product.slug} {...product} />
        ))}
      </div>
    </>
  );
}
