"use client";

import Image from "next/image";
import { Heart, GitCompare, ShoppingCart, Star } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/stores/useCartStore";
import { useWishlistStore } from "@/stores/useWishlistStore";
import { useCompareStore } from "@/stores/useCompareStore";
import type { Product } from "@/lib/api/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  className?: string;
  layout?: "grid" | "list";
}

export function ProductCard({ product, className, layout = "grid" }: ProductCardProps) {
  const router = useRouter();
  const addItem = useCartStore((s) => s.addItem);
  const wishlist = useWishlistStore((s) => s.productIds);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const compareIds = useCompareStore((s) => s.productIds);
  const toggleCompare = useCompareStore((s) => s.toggle);

  const price = product.price ?? 0;
  const discountPrice = product.discount_price ?? null;
  const discount = discountPrice && price > 0 ? Math.round((1 - discountPrice / price) * 100) : 0;
  const outOfStock = (product.stock ?? 0) <= 0;
  const lowStock = !outOfStock && (product.stock ?? 0) <= 5;
  const wished = wishlist.includes(product.slug ?? product.id);
  const comparing = compareIds.includes(product.slug ?? product.id);

  const addToCart = () => {
    addItem(product.slug ?? product.id, 1);
    toast.success("Added to cart");
  };

  return (
    <div className={cn("group relative flex w-full rounded-2xl border border-border bg-surface shadow-card transition-all hover:-translate-y-1 hover:shadow-[0_18px_44px_-18px_rgba(99,102,241,0.45)]", layout === "list" ? "flex-row overflow-hidden" : "flex flex-col", className)}>
      <button
        type="button"
        onClick={() => router.push(`/products/${product.slug ?? product.id}`)}
        className={cn("relative block overflow-hidden bg-surface-2", layout === "list" ? "h-40 w-40 shrink-0" : "aspect-square w-full rounded-t-2xl")}
        aria-label={product.title}
      >
        {product.images?.[0] ? (
          <Image src={product.images[0]} alt={product.title} fill className="object-contain p-4 transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-text-muted">No image</div>
        )}
      </button>

      {(discount > 0 || product.status === "pending" || lowStock || outOfStock) ? (
        <span className="absolute left-3 top-3 z-10 rounded-full bg-danger/90 px-2 py-0.5 text-xs font-bold text-white">
          {discount > 0 ? `-${discount}%` : product.status === "pending" ? "Pending" : outOfStock ? "Out of stock" : "Low stock"}
        </span>
      ) : null}

      <button
        type="button"
        onClick={() => toggleWishlist(product.slug ?? product.id)}
        aria-label="Toggle wishlist"
        aria-pressed={wished}
        className="absolute right-3 top-3 z-10 flex size-9 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur transition-transform hover:scale-110"
      >
        <Heart className={cn("size-4", wished ? "fill-danger text-danger" : "text-text-muted")} />
      </button>

      <button
        type="button"
        onClick={() => toggleCompare(product.slug ?? product.id)}
        aria-label="Toggle compare"
        aria-pressed={comparing}
        className={cn(
          "absolute right-11 top-3 z-10 flex size-9 items-center justify-center rounded-full bg-background/80 text-foreground backdrop-blur transition-all hover:scale-110",
          comparing ? "text-primary" : "text-text-muted",
        )}
      >
        <GitCompare className={cn("size-4", comparing && "fill-primary text-primary")} />
      </button>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-text-muted">{product.brand ?? "ShopEase"}</p>
        <h3 className="line-clamp-2 font-display text-base font-semibold leading-snug">{product.title}</h3>
        <div className="flex items-center gap-1 text-sm">
          <Star className="size-4 fill-warning text-warning" />
          <span className="font-semibold">{product.rating ?? 0}</span>
          <span className="text-text-muted">({product.reviews_count ?? 0})</span>
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <div>
            <p className="font-display text-lg font-bold">৳ {(discountPrice ?? price).toLocaleString()}</p>
            {discountPrice ? <p className="text-xs text-text-muted line-through">৳ {price.toLocaleString()}</p> : null}
          </div>
          <Button size="icon" onClick={addToCart} disabled={outOfStock} aria-label="Add to cart">
            <ShoppingCart className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
