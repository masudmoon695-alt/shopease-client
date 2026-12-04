"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { MiniCartDrawer } from "@/components/store/MiniCartDrawer";
import { useCartStore } from "@/stores/useCartStore";
import { useMounted } from "@/hooks/useMounted";
import { cn } from "@/lib/utils";

export function CartButton({ className }: { className?: string }) {
  const mounted = useMounted();
  const [open, setOpen] = useState(false);
  const rawCount = useCartStore((s) => s.items.reduce((n, i) => n + i.qty, 0));
  const count = mounted ? rawCount : 0;

  return (
    <div className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Open cart, ${count} items`}
        className="relative flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-surface-2"
      >
        <ShoppingBag className="size-5" />
        {count > 0 ? (
          <motion.span
            key={count}
            initial={{ scale: 0.7 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 450, damping: 20 }}
            className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-gradient-brand text-[10px] font-bold text-white shadow-sm"
          >
            {count > 9 ? "9+" : count}
          </motion.span>
        ) : null}
      </button>
      <MiniCartDrawer open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
