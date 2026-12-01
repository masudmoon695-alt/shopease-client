"use client";

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import type { Product } from "@/lib/api/types";
import { ProductCard } from "@/components/store/ProductCard";

export function HomeBestSellers() {
  const { data } = useQuery({ queryKey: ["products", "best-sellers"], queryFn: () => apiFetch<Product[]>("/products/best-sellers") });

  if (!data || data.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 className="font-display text-3xl font-bold tracking-tight">Best sellers</h2>
      <p className="mt-1 text-sm text-text-muted">Most loved by our customers.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.slice(0, 4).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
