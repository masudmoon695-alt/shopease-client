"use client";

import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import type { Product } from "@/lib/api/types";
import { ProductCard } from "@/components/store/ProductCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HomeNewArrivals() {
  const router = useRouter();
  const { data } = useQuery({ queryKey: ["products", "new-arrivals"], queryFn: () => apiFetch<Product[]>("/products/new-arrivals") });
  const scroller = (dir: number) => {
    document.getElementById("new-arrivals-track")?.scrollBy({ left: dir * 800, behavior: "smooth" });
  };

  if (!data || data.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Just landed</p>
          <h2 className="font-display text-3xl font-bold tracking-tight">New arrivals</h2>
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
      <div
        id="new-arrivals-track"
        className={cn("flex gap-4 overflow-x-auto scroll-smooth snap-x pb-4", "snap-x")}
      >
        {data.slice(0, 10).map((p) => (
          <div key={p.id} className="w-[78%] shrink-0 snap-start sm:w-[45%]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
      <div className="mt-6 text-center">
        <Button variant="outline" onClick={() => router.push("/products?sort=newest")}>
          View all new arrivals
        </Button>
      </div>
    </section>
  );
}
