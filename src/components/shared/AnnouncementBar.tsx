"use client";

import { useState, useSyncExternalStore } from "react";
import { Sparkles } from "lucide-react";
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

  if (!isVisible) return null;

  const dismiss = () => {
    window.localStorage.setItem(DISMISS_KEY, "1");
    setOverride(false);
  };

  return (
    <div
      className={cn(
        "w-full bg-linear-to-r from-primary via-primary-2 to-accent text-white text-xs font-medium",
        className,
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center">
        <Sparkles className="size-3.5" aria-hidden="true" />
        <span>
          Free delivery on orders over ৳ 5,000 · Genuine products with official
          warranty
        </span>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss announcement"
          className="ml-2 rounded-full px-1.5 leading-none transition-colors hover:bg-white/20"
        >
          ×
        </button>
      </div>
    </div>
  );
}
