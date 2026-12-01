"use client";

import { ShoppingBag } from "lucide-react";
import { useState } from "react";
import { MiniCartDrawer } from "@/components/store/MiniCartDrawer";
import { useCartStore } from "@/stores/useCartStore";
import { cn } from "@/lib/utils";

export function CartButton({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const count = useCartStore((s) => s.items.reduce((n, i) => n + i.qty, 0));

  return (
    <div className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Open cart, ${count} items`}
        className="rounded-full p-2 text-foreground hover:bg-surface-2"
      >
        <ShoppingBag className="size-5" />
        {count > 0 ? (
          <span className="absolute -top-0.5 -right-0.5 flex size-5 items-center justify-center rounded-full bg-danger text-[10px] font-bold text-white">
            {count > 9 ? "9+" : count}
          </span>
        ) : null}
      </button>
      <MiniCartDrawer open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
