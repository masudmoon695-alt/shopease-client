"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import type { Product } from "@/lib/api/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 6000;

export function HomeHero() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const { data: deals } = useQuery({ queryKey: ["products", "flash-deals"], queryFn: () => apiFetch<Product[]>("/products/flash-deals") });
  const { data: featured } = useQuery({ queryKey: ["products", "featured"], queryFn: () => apiFetch<Product[]>("/products/featured") });
  const { data: newArrivals } = useQuery({ queryKey: ["products", "new-arrivals"], queryFn: () => apiFetch<Product[]>("/products/new-arrivals") });

  const slides = useMemo(() => {
    const pool = deals && deals.length > 0 ? deals : featured && featured.length > 0 ? featured : newArrivals ?? [];
    return pool.slice(0, 5);
  }, [deals, featured, newArrivals]);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % slides.length), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  if (slides.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-4xl font-bold tracking-tight">Genuine PC parts &amp; laptops</h1>
        <p className="mt-3 text-text-muted">Loading today&apos;s featured products…</p>
      </section>
    );
  }

  return (
    <section
      className="relative mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative overflow-hidden rounded-3xl">
        <div
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((s) => (
            <div key={s.id} className="relative aspect-[16/9] w-full md:aspect-[21/9]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.images?.[0]} alt={s.title} className="h-full w-full object-contain bg-surface-2" />
              <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 sm:p-10">
                <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-white">Featured</span>
                <h2 className="mt-3 max-w-xl font-display text-3xl font-bold tracking-tight sm:text-5xl">{s.title}</h2>
                <div className="mt-4 flex items-center gap-4">
                  <p className="font-display text-2xl font-bold">
                    ৳ {(s.discount_price ?? s.price ?? 0).toLocaleString()}
                  </p>
                  {(s.discount_price ?? 0) > 0 ? (
                    <p className="text-sm text-text-muted line-through">৳ {(s.price ?? 0).toLocaleString()}</p>
                  ) : null}
                  <Button onClick={() => router.push(`/products/${s.slug ?? s.id}`)}>Shop now</Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
          className="absolute left-4 top-1/2 hidden -translate-y-1/2 rounded-full border border-border bg-background/80 p-2 backdrop-blur md:flex"
        >
          <ChevronLeft />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => setIndex((i) => (i + 1) % slides.length)}
          className="absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-full border border-border bg-background/80 p-2 backdrop-blur md:flex"
        >
          <ChevronRight />
        </button>

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn("h-2 rounded-full transition-all", i === index ? "w-8 bg-primary" : "w-2 bg-border")}
            />
          ))}
        </div>

        <div className="absolute bottom-0 h-1 bg-primary/20">
          <motion.div
            key={index}
            className="h-full bg-gradient-to-r from-primary to-accent"
            initial={{ scaleX: 0 }}
            animate={paused ? undefined : { scaleX: 1 }}
            transition={paused ? undefined : { duration: AUTOPLAY_MS, ease: "linear" }}
            onAnimationComplete={() => setIndex((i) => (i + 1) % slides.length)}
          />
        </div>
      </div>
    </section>
  );
}
