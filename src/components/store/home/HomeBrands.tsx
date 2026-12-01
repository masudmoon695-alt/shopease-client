"use client";

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import type { Product } from "@/lib/api/types";

export function HomeBrands() {
  const { data } = useQuery({ queryKey: ["products", "all"], queryFn: () => apiFetch<Product[]>("/products") });

  const brands = Array.from(
    new Set((data ?? []).map((p) => p.brand).filter((b): b is string => Boolean(b))),
  ).slice(0, 12);

  if (brands.length === 0) {
    return null;
  }

  return (
    <section className="border-y border-border bg-surface/60 py-10">
      <div className="mx-auto max-w-7xl overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-10 overflow-x-auto">
          {brands.map((b) => (
            <span key={b} className="shrink-0 font-display text-xl font-bold tracking-tight text-text-muted/80">
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
