"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Heart, LogOut, Settings, ShieldCheck, ShoppingBag, Store } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth";
import { useWishlistStore } from "@/stores/useWishlistStore";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function UserMenu({ className }: { className?: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const wishlist = useWishlistStore((s) => s.productIds);

  const signOut = async () => {
    try {
      await authClient.signOut();
      toast.success("Signed out");
    } catch {
      // ignore sign-out errors
    } finally {
      setOpen(false);
      router.push("/");
      router.refresh();
    }
  };

  return (
    <div className={cn("relative", className)}>
      <Button
        variant="ghost"
        size="icon"
        className="rounded-full"
        onClick={() => setOpen((o) => !o)}
        aria-label="Account menu"
        aria-expanded={open}
      >
        <span className="text-sm font-bold">S</span>
      </Button>
      {open ? (
        <div className="absolute right-0 top-full z-50 mt-2 w-56 rounded-2xl border border-border bg-surface p-2 shadow-card">
          <div className="px-3 py-2">
            <p className="text-sm font-semibold">ShopEase Account</p>
          </div>
          <button
            type="button"
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm hover:bg-surface-2"
            onClick={() => {
              setOpen(false);
              router.push("/account");
            }}
          >
            <ShoppingBag className="size-4" /> Orders
          </button>
          <button
            type="button"
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm hover:bg-surface-2"
            onClick={() => {
              setOpen(false);
              router.push("/account?tab=wishlist");
            }}
          >
            <Heart className="size-4" /> Wishlist ({wishlist.length})
          </button>
          <button
            type="button"
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm hover:bg-surface-2"
            onClick={() => {
              setOpen(false);
              router.push("/seller");
            }}
          >
            <Store className="size-4" /> Seller area
          </button>
          <button
            type="button"
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm hover:bg-surface-2"
            onClick={() => {
              setOpen(false);
              router.push("/admin");
            }}
          >
            <ShieldCheck className="size-4" /> Admin area
          </button>
          <button
            type="button"
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm hover:bg-surface-2"
            onClick={() => {
              setOpen(false);
              router.push("/account?tab=settings");
            }}
          >
            <Settings className="size-4" /> Settings
          </button>
          <button
            type="button"
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm text-danger hover:bg-danger/10"
            onClick={signOut}
          >
            <LogOut className="size-4" /> Sign out
          </button>
        </div>
      ) : null}
    </div>
  );
}
