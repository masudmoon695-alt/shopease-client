"use client";

import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { ShoppingBag, Trash2 } from "lucide-react";
import Image from "next/image";
import { apiFetch } from "@/lib/api/client";
import type { Product } from "@/lib/api/types";
import { useCartStore } from "@/stores/useCartStore";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { QuantityStepper } from "@/components/shared/QuantityStepper";

const FALLBACK_FREE_DELIVERY_THRESHOLD = 5000;

export function CartView() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const setQty = useCartStore((s) => s.setQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const clear = useCartStore((s) => s.clear);

  const ids = items.map((i) => i.productId).join(",");
  const { data: products, isPending } = useQuery({
    queryKey: ["products", "by-ids", ids],
    queryFn: () => apiFetch<Product[]>(`/products/by-ids?ids=${ids}`),
    enabled: items.length > 0,
  });

  const { data: config } = useQuery({
    queryKey: ["config"],
    queryFn: () => apiFetch<Record<string, unknown>>("/config"),
  });

  const rawConfig = (config ?? {}) as Record<string, unknown>;
  const thresholdRaw = rawConfig.freeDeliveryThreshold ?? rawConfig.free_delivery_threshold ?? rawConfig.deliveryThreshold;
  const freeDeliveryThreshold = typeof thresholdRaw === "number" && thresholdRaw > 0 ? thresholdRaw : FALLBACK_FREE_DELIVERY_THRESHOLD;

  const productsList = products ?? [];
  const detailed = items
    .map((item) => ({ item, product: productsList.find((p) => (p.slug ?? p.id) === item.productId) }))
    .filter((d): d is { item: { productId: string; qty: number }; product: Product } => Boolean(d.product));

  const subtotal = detailed.reduce((sum, d) => sum + (d.product.price ?? 0) * d.item.qty, 0);
  const deliveryFree = subtotal <= 0 || subtotal >= freeDeliveryThreshold;
  const remaining = Math.max(0, freeDeliveryThreshold - subtotal);
  const progress = Math.min(100, (subtotal / freeDeliveryThreshold) * 100);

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

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold tracking-tight">Your cart</h1>
        <Button variant="ghost" onClick={clear}>
          Clear cart
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {isPending && detailed.length === 0 ? (
            <div className="space-y-3 rounded-2xl border border-border bg-surface p-4">
              <div className="aspect-square w-full animate-pulse rounded-xl bg-surface-2" />
              <div className="h-4 w-2/3 animate-pulse rounded bg-surface-2" />
            </div>
          ) : null}
          {detailed.map(({ item, product }) => {
            const outOfStock = (product.stock ?? 0) <= 0;
            return (
              <div key={item.productId} className="flex gap-4 rounded-2xl border border-border bg-surface p-4">
                <button type="button" onClick={() => router.push(`/products/${product.slug ?? product.id}`)} className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-surface-2" aria-label={product.title}>
                  {product.images?.[0] ? <Image src={product.images[0]} alt={product.title} fill sizes="96px" className="object-contain" /> : null}
                </button>
                <div className="min-w-0 flex-1">
                  <button type="button" onClick={() => router.push(`/products/${product.slug ?? product.id}`)} className="block truncate text-left font-semibold">
                    {product.title}
                  </button>
                  <p className="mt-1 text-sm text-text-muted">৳ {(product.discount_price ?? product.price ?? 0).toLocaleString()}</p>
                  {outOfStock ? <p className="mt-1 text-xs font-medium text-danger">Out of stock</p> : null}
                </div>
                <div className="flex flex-col items-end justify-between">
                  <QuantityStepper value={item.qty} onChange={(qty) => setQty(item.productId, qty)} min={1} max={Math.max(1, product.stock || 1)} disabled={outOfStock} />
                  <button type="button" onClick={() => removeItem(item.productId)} aria-label={`Remove ${product.title} from cart`} className="text-text-muted transition-colors hover:text-danger">
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="h-fit rounded-2xl border border-border bg-surface p-6">
          <h2 className="font-display text-lg font-semibold">Summary</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-text-muted">Subtotal</span>
              <span className="font-semibold">৳ {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-muted">Delivery</span>
              <span className="font-semibold">{deliveryFree ? "Free" : "Calculated at checkout"}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-2 text-base">
              <span className="font-semibold">Total</span>
              <span className="font-display font-bold">৳ {subtotal.toLocaleString()}</span>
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
        <div className="rounded-2xl border border-border bg-surface p-6">
          <div className="flex items-center justify-between text-sm">
            <p>
              Add <span className="font-semibold text-primary">৳ {remaining.toLocaleString()}</span> more to unlock{" "}
              <span className="font-semibold">free delivery</span>
            </p>
          </div>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-surface-2">
            <div className="h-full rounded-full bg-linear-to-r from-primary to-accent transition-all" style={{ width: `${progress}%` }} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
