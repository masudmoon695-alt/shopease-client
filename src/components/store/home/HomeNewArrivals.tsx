"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getNewArrivals } from "@/lib/api/products";
import type { Product } from "@/lib/api/types";
import { ProductCard, ProductCardSkeleton } from "@/components/store/ProductCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/button";

export function HomeNewArrivals({ initialArrivals }: { initialArrivals?: Product[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const { data, isPending } = useQuery({
    queryKey: ["products", "new-arrivals"],
    queryFn: getNewArrivals,
    initialData: initialArrivals && initialArrivals.length > 0 ? initialArrivals : undefined,
    staleTime: 60 * 1000,
  });

  const list = data ?? [];
  const scroller = (dir: number) => {
    trackRef.current?.scrollBy({ left: dir * 640, behavior: "smooth" });
  };

  if (isPending && list.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </section>
    );
  }

  if (list.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeader
          eyebrow="Just landed"
          title="New arrivals"
          subtitle="Freshly stocked hardware and latest-generation tech."
          viewAllHref="/products?sort=newest"
          className="mb-0 flex-1"
        />
        <div className="hidden gap-2 sm:flex">
          <Button variant="outline" size="icon" onClick={() => scroller(-1)} aria-label="Scroll new arrivals left">
            <ChevronLeft className="size-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => scroller(1)} aria-label="Scroll new arrivals right">
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="flex gap-4 overflow-x-auto scroll-smooth snap-x pb-4 [scrollbar-width:thin]"
      >
        {list.slice(0, 10).map((p) => (
          <div key={p.id} className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-[31%] lg:w-[24%]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
