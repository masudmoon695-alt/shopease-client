"use client";

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import type { Product } from "@/lib/api/types";
import { ProductCard } from "@/components/store/ProductCard";

export function HomeRecentlyViewed() {
  const { data } = useQuery({
    queryKey: ["products", "by-ids", "recently-viewed"],
    queryFn: async () => {
      const ids = (typeof window !== "undefined" ? JSON.parse(localStorage.getItem("shopease-recently-viewed") ?? "[]") : null) as string[];
      if (!ids?.length) return [] as Product[];
      return apiFetch<Product[]>(`/products/by-ids?ids=${ids.join(",")}`);
    },
    enabled: typeof window !== "undefined",
  });

  if (!data || data.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h2 className="font-display text-3xl font-bold tracking-tight">Recently viewed</h2>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.slice(0, 4).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
