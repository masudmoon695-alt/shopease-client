"use client";

import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { MapPin } from "lucide-react";
import { apiFetch } from "@/lib/api/client";
import type { Product, Shop } from "@/lib/api/types";
import { ProductCard } from "@/components/store/ProductCard";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";

interface ShopDetailProps {
  shop: Shop;
}

export function ShopDetail({ shop }: ShopDetailProps) {
  const slug = shop.slug ?? shop.id;
  const { data: products, isPending } = useQuery({
    queryKey: ["shops", slug, "products"],
    queryFn: () => apiFetch<Product[]>(`/shops/${slug}/products`),
    enabled: Boolean(slug),
  });

  const productsList = products ?? [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl border border-border bg-surface">
        {shop.banner ? (
          <div className="relative h-40 w-full overflow-hidden bg-surface-2">
            <Image src={shop.banner} alt="" fill sizes="100vw" className="object-cover" />
          </div>
        ) : null}
        <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
          {shop.logo ? (
            <div className="relative size-20 overflow-hidden rounded-2xl border border-border bg-surface-2">
              <Image src={shop.logo} alt="" fill sizes="80px" className="object-contain" />
            </div>
          ) : (
            <div className="flex size-20 items-center justify-center rounded-2xl bg-primary-soft font-display text-2xl font-bold text-primary">S</div>
          )}
          <div className="flex-1">
            <h1 className="font-display text-3xl font-bold tracking-tight">{shop.name ?? "ShopEase seller"}</h1>
            <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-text-muted">
              {typeof shop.rating === "number" ? <span>★ {shop.rating.toFixed(1)}</span> : null}
              {typeof shop.products_count === "number" ? <span>{shop.products_count} products</span> : null}
              {shop.address ? (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-4" /> {shop.address}
                </span>
              ) : null}
            </div>
            {shop.description ? <p className="mt-2 max-w-2xl text-sm text-text-muted">{shop.description}</p> : null}
          </div>
          {shop.phone ? (
            <Button
              variant="outline"
              onClick={() => {
                if (typeof window !== "undefined") window.location.href = `tel:${shop.phone}`;
              }}
            >
              Call seller
            </Button>
          ) : null}
        </div>
      </div>

      <h2 className="mt-12 font-display text-2xl font-bold tracking-tight">Products</h2>
      {isPending ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="space-y-3 rounded-2xl border border-border bg-surface p-4">
              <Skeleton className="aspect-square w-full rounded-xl" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          ))}
        </div>
      ) : productsList.length === 0 ? (
        <div className="mt-6">
          <EmptyState icon={MapPin} title="No products listed" description="This seller has not listed any products yet." />
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {productsList.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
