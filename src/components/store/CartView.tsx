"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { ShoppingBag, Trash2 } from "lucide-react";
import { getProductsByIds, getSiteConfig } from "@/lib/api/products";
import type { Product } from "@/lib/api/types";
import {
  formatBDT,
  getProductImages,
  getProductPrice,
  getProductStock,
} from "@/lib/formatters";
import { useMounted } from "@/hooks/useMounted";
import { useCartStore } from "@/stores/useCartStore";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { QuantityStepper } from "@/components/shared/QuantityStepper";
import { ProductImage } from "@/components/shared/ProductImage";

const FALLBACK_FREE_DELIVERY_THRESHOLD = 5000;

export function CartView() {
  const mounted = useMounted();
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const setQty = useCartStore((s) => s.setQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const clear = useCartStore((s) => s.clear);

  const ids = items.map((i) => i.productId);
  const { data: products, isPending } = useQuery({
    queryKey: ["products", "by-ids", ids.join(",")],
    queryFn: () => getProductsByIds(ids),
    enabled: mounted && items.length > 0,
  });

  const { data: config } = useQuery({
    queryKey: ["config"],
    queryFn: getSiteConfig,
    staleTime: 5 * 60 * 1000,
  });

  const thresholdRaw = config?.shipping?.freeDeliveryThreshold;
  const freeDeliveryThreshold =
    typeof thresholdRaw === "number" && thresholdRaw > 0
      ? thresholdRaw
      : FALLBACK_FREE_DELIVERY_THRESHOLD;

  if (!mounted) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-44" />
        <Skeleton className="h-44 w-full rounded-2xl" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="Your cart is empty"
        description="Browse the catalogue and add genuine PC parts or laptops to your cart."
        action={<Button onClick={() => router.push("/products")}>Start shopping</Button>}
      />
    );
  }

  const productsList = products ?? [];
  const detailed = items
    .map((item) => ({
      item,
      product: productsList.find((p) => (p.slug ?? p.id) === item.productId || p.id === item.productId),
    }))
    .filter((d): d is { item: { productId: string; qty: number }; product: Product } => Boolean(d.product));

  const subtotal = detailed.reduce((sum, d) => {
    const { currentPrice } = getProductPrice(d.product);
    return sum + currentPrice * d.item.qty;
  }, 0);
  const deliveryFree = subtotal >= freeDeliveryThreshold;
  const remaining = Math.max(0, freeDeliveryThreshold - subtotal);
  const progress = Math.min(100, (subtotal / freeDeliveryThreshold) * 100);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-extrabold tracking-tight">Your cart</h1>
        <Button variant="ghost" onClick={clear}>
          Clear cart
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {isPending && detailed.length === 0 ? (
            <div className="space-y-3 rounded-2xl border border-border bg-surface p-4">
              <Skeleton className="h-24 w-full rounded-xl" />
              <Skeleton className="h-24 w-full rounded-xl" />
            </div>
          ) : null}

          {detailed.map(({ item, product }) => {
            const stock = getProductStock(product);
            const outOfStock = stock <= 0;
            const { currentPrice, discountPrice, price } = getProductPrice(product);
            const image = getProductImages(product)[0];
            const productUrl = `/products/${product.slug ?? product.id}`;

            return (
              <div key={item.productId} className="flex gap-4 rounded-2xl border border-border bg-surface p-4 shadow-card">
                <Link
                  href={productUrl}
                  className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-surface-2 p-2"
                  aria-label={product.title}
                >
                  <ProductImage src={image} alt={product.title} fill sizes="96px" className="object-contain p-1" />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link href={productUrl} className="block truncate font-display font-semibold hover:text-primary">
                    {product.title}
                  </Link>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-display text-sm font-bold text-foreground">
                      {formatBDT(currentPrice)}
                    </span>
                    {discountPrice ? (
                      <span className="text-xs text-text-muted line-through">{formatBDT(price)}</span>
                    ) : null}
                  </div>
                  {outOfStock ? <p className="mt-1 text-xs font-semibold text-danger">Out of stock</p> : null}
                </div>
                <div className="flex flex-col items-end justify-between">
                  <QuantityStepper
                    value={item.qty}
                    onChange={(qty) => setQty(item.productId, qty)}
                    min={1}
                    max={Math.max(1, stock)}
                    disabled={outOfStock}
                  />
                  <button
                    type="button"
                    onClick={() => removeItem(item.productId)}
                    aria-label={`Remove ${product.title} from cart`}
                    className="text-text-muted transition-colors hover:text-danger"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="h-fit rounded-2xl border border-border bg-surface p-6 shadow-card">
          <h2 className="font-display text-lg font-bold">Order summary</h2>
          <div className="mt-4 space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-text-muted">Subtotal</span>
              <span className="font-semibold">{formatBDT(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Delivery</span>
              <span className="font-semibold text-success">
                {deliveryFree ? "Free" : "Calculated at checkout"}
              </span>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-base">
              <span className="font-semibold">Estimated total</span>
              <span className="font-display text-lg font-extrabold">{formatBDT(subtotal)}</span>
            </div>
          </div>
          <Button className="mt-6 w-full" onClick={() => router.push("/checkout")}>
            Proceed to checkout
          </Button>
          <Button variant="ghost" className="mt-2 w-full" onClick={() => router.push("/products")}>
            Continue shopping
          </Button>
        </aside>
      </div>

      {subtotal > 0 && !deliveryFree ? (
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-card">
          <div className="flex items-center justify-between text-sm">
            <p>
              Add <span className="font-bold text-primary">{formatBDT(remaining)}</span> more to unlock{" "}
              <span className="font-semibold">free delivery</span>
            </p>
          </div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-surface-2">
            <div
              className="h-full rounded-full bg-gradient-brand transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
