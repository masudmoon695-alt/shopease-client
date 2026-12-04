"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Flame } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getFlashDeals } from "@/lib/api/products";
import type { Product } from "@/lib/api/types";
import { getProductPrice } from "@/lib/formatters";
import { ProductCard, ProductCardSkeleton } from "@/components/store/ProductCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/button";

function useRollingCountdown(explicitEndDate?: string) {
  const [targetMs, setTargetMs] = useState<number>(() => {
    if (explicitEndDate) {
      const parsed = new Date(explicitEndDate).getTime();
      if (!Number.isNaN(parsed) && parsed > Date.now()) return parsed;
    }
    return Date.now() + 24 * 60 * 60 * 1000;
  });
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => {
      const current = Date.now();
      setNow(current);
      if (current >= targetMs) {
        setTargetMs(current + 24 * 60 * 60 * 1000);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [targetMs]);

  const diff = Math.max(0, targetMs - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}

export function HomeFlashDeals({ initialDeals }: { initialDeals?: Product[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const { data: deals, isPending } = useQuery({
    queryKey: ["products", "flash-deals"],
    queryFn: getFlashDeals,
    initialData: initialDeals && initialDeals.length > 0 ? initialDeals : undefined,
    staleTime: 60 * 1000,
  });

  const discounted = useMemo(() => {
    return (deals ?? [])
      .filter((d) => getProductPrice(d).hasDiscount)
      .sort((a, b) => getProductPrice(b).discountPercent - getProductPrice(a).discountPercent);
  }, [deals]);

  const { days, hours, minutes, seconds } = useRollingCountdown(discounted[0]?.endDate);

  const scroller = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 640, behavior: "smooth" });
  };

  if (isPending && discounted.length === 0) {
    return (
      <section className="border-y border-border/60 bg-surface-2/60 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (discounted.length === 0) return null;

  return (
    <section className="relative overflow-hidden border-y border-border/60 bg-linear-to-b from-primary-soft/50 via-surface-2/70 to-background py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Limited-time savings"
            eyebrowClassName="text-danger"
            title="Flash deals"
            subtitle="Handpicked price drops across laptops, GPUs, and peripherals."
            viewAllHref="/products?discountOnly=true"
            className="mb-0 flex-1"
          />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 rounded-2xl border border-border bg-surface/90 px-4 py-2.5 shadow-card backdrop-blur-md">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-danger">
                <Flame className="size-4 fill-danger/20" /> Offer ends in
              </span>
              <div className="flex items-center gap-1.5">
                {[
                  { label: "D", value: days },
                  { label: "H", value: hours },
                  { label: "M", value: minutes },
                  { label: "S", value: seconds },
                ].map((cell) => (
                  <div
                    key={cell.label}
                    className="flex min-w-[44px] flex-col items-center rounded-xl border border-border bg-surface-2 px-2 py-1"
                  >
                    <span className="font-display text-base font-extrabold tabular-nums text-foreground">
                      {String(cell.value).padStart(2, "0")}
                    </span>
                    <span className="text-[9px] font-bold uppercase text-text-muted">{cell.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden gap-2 sm:flex">
              <Button variant="outline" size="icon" onClick={() => scroller(-1)} aria-label="Scroll flash deals left">
                <ChevronLeft className="size-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={() => scroller(1)} aria-label="Scroll flash deals right">
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth snap-x pb-4 [scrollbar-width:thin]"
        >
          {discounted.slice(0, 10).map((p) => (
            <div key={p.id} className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-[31%] lg:w-[24%]">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
