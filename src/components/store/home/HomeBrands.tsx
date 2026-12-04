"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { getProductFilters } from "@/lib/api/products";

export function HomeBrands({ initialBrands }: { initialBrands?: string[] }) {
  const { data } = useQuery({
    queryKey: ["products", "filters"],
    queryFn: getProductFilters,
    staleTime: 5 * 60 * 1000,
  });

  const brands = (data?.brands?.map((b) => b.brand) ?? initialBrands ?? []).slice(0, 18);

  if (brands.length === 0) return null;

  const loopItems = [...brands, ...brands];

  return (
    <section aria-label="Featured brands" className="overflow-hidden border-y border-border bg-surface-2/60 py-8">
      <div className="mx-auto mb-4 max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-text-muted">
          Authorised global tech brands
        </p>
      </div>
      <div className="relative flex overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-6 px-4">
          {loopItems.map((brand, idx) => (
            <Link
              key={`${brand}-${idx}`}
              href={`/products?brand=${encodeURIComponent(brand)}`}
              className="shrink-0 rounded-full border border-border bg-surface px-5 py-2 font-display text-sm font-bold tracking-tight text-text-muted transition-colors hover:border-primary/40 hover:text-primary"
            >
              {brand}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
