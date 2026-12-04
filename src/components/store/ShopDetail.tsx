"use client";

import { useQuery } from "@tanstack/react-query";
import { MapPin, Star, Store } from "lucide-react";
import { apiFetch } from "@/lib/api/client";
import type { Product, Shop } from "@/lib/api/types";
import { normalizeShop } from "@/lib/formatters";
import { ProductCard, ProductCardSkeleton } from "@/components/store/ProductCard";
import { ProductImage } from "@/components/shared/ProductImage";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

interface ShopDetailProps {
  shop: Shop;
}

export function ShopDetail({ shop: rawShop }: ShopDetailProps) {
  const shop = normalizeShop(rawShop);
  const slug = shop.slug;

  const { data: products, isPending } = useQuery({
    queryKey: ["shops", slug, "products"],
    queryFn: async () => {
      const res = await apiFetch<Product[]>(`/shops/${slug}/products`);
      return Array.isArray(res) ? res : [];
    },
    enabled: Boolean(slug),
  });

  const productsList = products ?? [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-card">
        {shop.banner ? (
          <div className="relative h-44 w-full overflow-hidden bg-surface-2">
            <ProductImage src={shop.banner} alt={shop.name} fill sizes="100vw" className="object-cover" />
          </div>
        ) : (
          <div className="h-28 w-full bg-gradient-brand opacity-90" />
        )}

        <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
          {shop.logo ? (
            <div className="relative size-20 overflow-hidden rounded-2xl border border-border bg-surface-2">
              <ProductImage src={shop.logo} alt={shop.name} fill sizes="80px" className="object-contain p-1" />
            </div>
          ) : (
            <div className="flex size-20 items-center justify-center rounded-2xl bg-primary-soft font-display text-2xl font-bold text-primary">
              {shop.name.slice(0, 1).toUpperCase()}
            </div>
          )}

          <div className="flex-1">
            <h1 className="font-display text-3xl font-extrabold tracking-tight">{shop.name}</h1>
            <div className="mt-1.5 flex flex-wrap items-center gap-3 text-sm text-text-muted">
              {shop.rating > 0 ? (
                <span className="inline-flex items-center gap-1 font-semibold text-foreground">
                  <Star className="size-4 fill-warning text-warning" /> {shop.rating.toFixed(1)}
                </span>
              ) : null}
              <span>{productsList.length} products</span>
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

      <h2 className="mt-12 font-display text-2xl font-bold tracking-tight">Shop catalogue</h2>
      {isPending ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : productsList.length === 0 ? (
        <div className="mt-6">
          <EmptyState icon={Store} title="No products listed" description="This seller has not listed any products yet." />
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
