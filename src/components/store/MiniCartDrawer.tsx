"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { getProductsByIds } from "@/lib/api/products";
import { formatBDT, getProductImages, getProductPrice, getProductStock } from "@/lib/formatters";
import { useCartStore } from "@/stores/useCartStore";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/shared/ProductImage";

export function MiniCartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const items = useCartStore((s) => s.items);
  const setQty = useCartStore((s) => s.setQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const router = useRouter();

  const ids = useMemo(() => items.map((i) => i.productId), [items]);
  const { data: products } = useQuery({
    queryKey: ["products", "by-ids", ids.join(",")],
    queryFn: () => getProductsByIds(ids),
    enabled: open && ids.length > 0,
  });

  if (!open) return null;

  const productList = products ?? [];
  const rows = items.map((item) => {
    const product = productList.find((p) => (p.slug ?? p.id) === item.productId || p.id === item.productId);
    const { currentPrice } = product ? getProductPrice(product) : { currentPrice: 0 };
    const stock = product ? getProductStock(product) : 99;
    const images = product ? getProductImages(product) : [];
    return { item, product, currentPrice, stock, image: images[0] };
  });

  const totalItems = items.reduce((n, i) => n + i.qty, 0);
  const subtotal = rows.reduce((sum, r) => sum + r.currentPrice * r.item.qty, 0);

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div className="absolute inset-0 bg-black/55 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-border bg-surface shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-lg font-bold">Your cart</h2>
            <span className="rounded-full bg-primary-soft px-2 py-0.5 text-xs font-semibold text-primary">
              {totalItems}
            </span>
          </div>
          <button type="button" onClick={onClose} aria-label="Close cart" className="rounded-full p-2 transition-colors hover:bg-surface-2">
            <X className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-16 text-center">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-primary-soft text-primary">
                <ShoppingBag className="size-7" />
              </span>
              <p className="font-display text-base font-semibold">Your cart is empty</p>
              <p className="max-w-xs text-xs text-text-muted">Add genuine PC parts or laptops to start your order.</p>
              <Button size="sm" variant="outline" onClick={() => { onClose(); router.push("/products"); }}>
                Browse products
              </Button>
            </div>
          ) : (
            <ul className="space-y-3">
              {rows.map(({ item, product, currentPrice, stock, image }) => (
                <li key={item.productId} className="flex items-center gap-3 rounded-2xl border border-border bg-background/50 p-3">
                  <Link
                    href={`/products/${product?.slug ?? item.productId}`}
                    onClick={onClose}
                    className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-surface-2 p-1.5"
                  >
                    <ProductImage src={image} alt={product?.title ?? "Product"} fill sizes="64px" className="object-contain p-1" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/products/${product?.slug ?? item.productId}`}
                      onClick={onClose}
                      className="block truncate text-sm font-semibold hover:text-primary"
                    >
                      {product?.title ?? item.productId}
                    </Link>
                    <p className="mt-0.5 text-xs font-bold text-primary">
                      {currentPrice > 0 ? formatBDT(currentPrice) : `Qty ${item.qty}`}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        className="flex size-6 items-center justify-center rounded-full border border-border hover:bg-surface-2"
                        onClick={() => setQty(item.productId, item.qty - 1)}
                      >
                        <Minus className="size-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-semibold">{item.qty}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        className="flex size-6 items-center justify-center rounded-full border border-border hover:bg-surface-2 disabled:opacity-40"
                        disabled={item.qty >= Math.max(1, stock)}
                        onClick={() => setQty(item.productId, item.qty + 1)}
                      >
                        <Plus className="size-3" />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="Remove item"
                    className="rounded-full p-1.5 text-text-muted transition-colors hover:bg-danger/10 hover:text-danger"
                    onClick={() => removeItem(item.productId)}
                  >
                    <Trash2 className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 ? (
          <div className="border-t border-border bg-surface px-5 py-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-muted">Subtotal ({totalItems} items)</span>
              <span className="font-display text-lg font-extrabold text-foreground">
                {formatBDT(subtotal)}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button variant="outline" onClick={() => { onClose(); router.push("/cart"); }}>
                View cart
              </Button>
              <Button onClick={() => { onClose(); router.push("/checkout"); }}>
                Checkout
              </Button>
            </div>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
