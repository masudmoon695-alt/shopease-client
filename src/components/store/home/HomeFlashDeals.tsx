"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import type { Product } from "@/lib/api/types";
import { ProductCard } from "@/components/store/ProductCard";
import { Button } from "@/components/ui/button";

function useCountdown(target: Date) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const diff = Math.max(0, target.getTime() - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  return { days, hours, minutes, seconds };
}

export function HomeFlashDeals() {
  const { data: deals } = useQuery({ queryKey: ["products", "flash-deals"], queryFn: () => apiFetch<Product[]>("/products/flash-deals") });

  const discounted = useMemo(
    () =>
      (deals ?? []).filter((d) => (d.discount_price ?? 0) > 0 && (d.discount_price ?? 0) < (d.price ?? 0)),
    [deals],
  );

  const target = useState(() => {
    const end = discounted[0]?.endDate ? new Date(discounted[0].endDate) : new Date(Date.now() + 86400000);
    return Number.isNaN(end.getTime()) ? new Date(Date.now() + 86400000) : end;
  })[0];

  const { days, hours, minutes, seconds } = useCountdown(target);
  const scrollRef = useRef<HTMLDivElement>(null);
  const scroller = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 640, behavior: "smooth" });
  };

  if (discounted.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold tracking-tight">Flash deals</h2>
        <p className="mt-2 text-text-muted">No flash deals right now. Check back soon.</p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-danger">Limited time</p>
          <h2 className="font-display text-3xl font-bold tracking-tight">Flash deals</h2>
          <p className="mt-1 text-sm text-text-muted">Offer ends in</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" onClick={() => scroller(-1)} aria-label="Scroll left">
            <ChevronLeft />
          </Button>
          <Button variant="outline" size="icon" onClick={() => scroller(1)} aria-label="Scroll right">
            <ChevronRight />
          </Button>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto scroll-smooth snap-x pb-4">
        {discounted.map((p) => (
          <div key={p.id} className="w-[78%] shrink-0 snap-start sm:w-[45%]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-4 rounded-2xl border border-border bg-surface p-4">
        {[
          { label: "Days", value: days },
          { label: "Hours", value: hours },
          { label: "Min", value: minutes },
          { label: "Sec", value: seconds },
        ].map((cell) => (
          <div key={cell.label} className="text-center">
            <p className="font-display text-3xl font-bold tabular-nums">{String(cell.value).padStart(2, "0")}</p>
            <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">{cell.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
