"use client";

import { useQuery } from "@tanstack/react-query";
import { getBestSellers } from "@/lib/api/products";
import type { Product } from "@/lib/api/types";
import { ProductCard, ProductCardSkeleton } from "@/components/store/ProductCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { StaggerGrid, StaggerItem } from "@/components/shared/MotionPrimitives";

export function HomeBestSellers({ initialBestSellers }: { initialBestSellers?: Product[] }) {
  const { data, isPending } = useQuery({
    queryKey: ["products", "best-sellers"],
    queryFn: getBestSellers,
    initialData: initialBestSellers && initialBestSellers.length > 0 ? initialBestSellers : undefined,
    staleTime: 60 * 1000,
  });

  const list = data ?? [];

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
      <SectionHeader
        eyebrow="Customer favourites"
        title="Best sellers"
        subtitle="Most ordered products across Bangladesh this week."
        viewAllHref="/products?sort=best-selling"
      />
      <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {list.slice(0, 8).map((p) => (
          <StaggerItem key={p.id}>
            <ProductCard product={p} />
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
}
