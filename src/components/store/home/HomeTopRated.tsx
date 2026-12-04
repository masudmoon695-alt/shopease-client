"use client";

import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/lib/api/products";
import type { Product } from "@/lib/api/types";
import { ProductCard, ProductCardSkeleton } from "@/components/store/ProductCard";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { StaggerGrid, StaggerItem } from "@/components/shared/MotionPrimitives";

export function HomeTopRated({ initialTopRated }: { initialTopRated?: Product[] }) {
  const { data, isPending } = useQuery({
    queryKey: ["products", "top-rated"],
    queryFn: async () => {
      const res = await getProducts({ sort: "top-rated", limit: 8 });
      return res.data;
    },
    initialData: initialTopRated && initialTopRated.length > 0 ? initialTopRated : undefined,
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
        eyebrow="Highest rated"
        title="Top rated hardware"
        subtitle="Verified tech picks praised for reliability and value."
        viewAllHref="/products?sort=top-rated"
      />
      <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {list.slice(0, 4).map((p) => (
          <StaggerItem key={p.id}>
            <ProductCard product={p} />
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
}
