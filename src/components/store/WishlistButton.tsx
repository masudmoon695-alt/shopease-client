"use client";

import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useWishlistStore } from "@/stores/useWishlistStore";
import { useMounted } from "@/hooks/useMounted";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function WishlistButton({ className }: { className?: string }) {
  const mounted = useMounted();
  const router = useRouter();
  const productIds = useWishlistStore((s) => s.productIds);
  const count = mounted ? productIds.length : 0;

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={`Wishlist, ${count} items`}
      className={cn("relative rounded-full", className)}
      onClick={() => router.push("/account/wishlist")}
    >
      <Heart className="size-5" />
      {count > 0 ? (
        <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-danger text-[10px] font-bold text-white shadow-sm">
          {count > 9 ? "9+" : count}
        </span>
      ) : null}
    </Button>
  );
}
