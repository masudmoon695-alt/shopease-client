"use client";

import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useWishlistStore } from "@/stores/useWishlistStore";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function WishlistButton({ className }: { className?: string }) {
  const router = useRouter();
  const productIds = useWishlistStore((s) => s.productIds);

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Wishlist"
      className={cn("relative rounded-full", className)}
      onClick={() => router.push("/account?tab=wishlist")}
    >
      <Heart className="size-5" />
      {productIds.length > 0 ? (
        <span className="absolute -top-0.5 -right-0.5 flex size-5 items-center justify-center rounded-full bg-danger text-[10px] font-bold text-white">
          {productIds.length > 9 ? "9+" : productIds.length}
        </span>
      ) : null}
    </Button>
  );
}
