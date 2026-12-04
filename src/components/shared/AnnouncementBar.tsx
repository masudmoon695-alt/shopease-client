"use client";

import { useState, useSyncExternalStore } from "react";
import { useQuery } from "@tanstack/react-query";
import { Sparkles, X } from "lucide-react";
import { getSiteConfig } from "@/lib/api/products";
import { formatBDT } from "@/lib/formatters";
import { cn } from "@/lib/utils";

const DISMISS_KEY = "shopease-announcement-dismissed";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getSnapshot() {
  return window.localStorage.getItem(DISMISS_KEY) !== "1";
}

function getServerSnapshot() {
  return true;
}

export function AnnouncementBar({ className }: { className?: string }) {
  const visible = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [override, setOverride] = useState<boolean | null>(null);
  const isVisible = override ?? visible;

  const { data: config } = useQuery({
    queryKey: ["config"],
    queryFn: getSiteConfig,
    staleTime: 5 * 60 * 1000,
  });

  if (!isVisible) return null;

  const threshold = config?.shipping?.freeDeliveryThreshold;
  const promoText =
    typeof threshold === "number" && threshold > 0
      ? `Free delivery on orders over ${formatBDT(threshold)} · Official warranty across Bangladesh`
      : "Genuine PC parts & laptops · Official warranty · Fast delivery across Bangladesh";

  const dismiss = () => {
    window.localStorage.setItem(DISMISS_KEY, "1");
    setOverride(false);
  };

  return (
    <div
      className={cn(
        "relative w-full bg-linear-to-r from-primary via-primary-2 to-accent text-xs font-medium text-white",
        className,
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-8 py-2 text-center">
        <Sparkles className="size-3.5 shrink-0" aria-hidden="true" />
        <span className="truncate">{promoText}</span>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss announcement"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 transition-colors hover:bg-white/20"
        >
          <X className="size-3.5" />
        </button>
      </div>
    </div>
  );
}
