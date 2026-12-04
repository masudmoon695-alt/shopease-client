"use client";

import { useQuery } from "@tanstack/react-query";
import { getProductsByIds } from "@/lib/api/products";
import type { Product } from "@/lib/api/types";
import { useMounted } from "@/hooks/useMounted";
import { ProductCard } from "@/components/store/ProductCard";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function HomeRecentlyViewed() {
  const mounted = useMounted();

  const { data } = useQuery({
    queryKey: ["products", "by-ids", "recently-viewed"],
    queryFn: async () => {
      if (typeof window === "undefined") return [] as Product[];
      const ids = JSON.parse(localStorage.getItem("shopease-recently-viewed") ?? "[]") as string[];
      if (!Array.isArray(ids) || ids.length === 0) return [] as Product[];
      return getProductsByIds(ids.slice(0, 8));
    },
    enabled: mounted,
    staleTime: 60 * 1000,
  });

  if (!mounted || !data || data.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Pick up where you left off"
        title="Recently viewed"
        subtitle="Products you checked out recently."
        viewAllHref="/products"
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.slice(0, 4).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
