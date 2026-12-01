"use client";

import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/stores/useCartStore";
import { Button } from "@/components/ui/button";

export function MiniCartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const items = useCartStore((s) => s.items);
  const setQty = useCartStore((s) => s.setQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const router = useRouter();

  if (!open) return null;

  const subtotal = items.reduce((n, i) => n + i.qty, 0);

  return (
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-surface shadow-card">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="font-display text-lg font-semibold">Your cart</h2>
          <button type="button" onClick={onClose} aria-label="Close cart" className="rounded-full p-2 hover:bg-surface-2">
            <X className="size-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-16 text-center">
              <span className="flex size-14 items-center justify-center rounded-full bg-primary-soft text-primary">
                <ShoppingBag className="size-7" />
              </span>
              <p className="text-sm text-text-muted">Your cart is empty.</p>
              <Button size="sm" variant="outline" onClick={() => { onClose(); router.push("/products"); }}>
                Browse products
              </Button>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li key={item.productId} className="flex items-center justify-between gap-3 rounded-2xl border border-border p-3">
                  <div>
                    <p className="text-sm font-medium">Product #{item.productId}</p>
                    <p className="text-xs text-text-muted">Qty {item.qty}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      className="rounded-full border border-border p-1"
                      onClick={() => setQty(item.productId, item.qty - 1)}
                    >
                      <Minus className="size-3" />
                    </button>
                    <span className="w-6 text-center text-sm">{item.qty}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      className="rounded-full border border-border p-1"
                      onClick={() => setQty(item.productId, item.qty + 1)}
                    >
                      <Plus className="size-3" />
                    </button>
                    <button
                      type="button"
                      aria-label="Remove item"
                      className="rounded-full p-1 text-danger"
                      onClick={() => removeItem(item.productId)}
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="border-t border-border px-5 py-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-muted">Subtotal ({subtotal} items)</span>
            <span className="font-semibold">৳ 0</span>
          </div>
          <Button className="mt-3 w-full" onClick={() => { onClose(); router.push("/checkout"); }}>
            Proceed to checkout
          </Button>
        </div>
      </aside>
    </div>
  );
}
