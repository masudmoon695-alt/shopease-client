"use client";

import { useEffect, useState } from "react";
import { WifiOff, Wifi, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export function NetworkStatusBanner() {
  const [isOnline, setIsOnline] = useState(true);
  const [isSlow, setIsSlow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const checkOnline = () => setIsOnline(navigator.onLine);

    const checkSlow = async () => {
      try {
        const start = performance.now();
        await fetch("/favicon.ico", { cache: "no-cache", method: "HEAD" });
        const duration = performance.now() - start;
        setIsSlow(duration > 2000);
      } catch {
        setIsSlow(true);
      }
    };

    checkOnline();
    checkSlow();

    window.addEventListener("online", checkOnline);
    window.addEventListener("offline", checkOnline);

    const slowCheckInterval = setInterval(checkSlow, 30000);

    return () => {
      window.removeEventListener("online", checkOnline);
      window.removeEventListener("offline", checkOnline);
      clearInterval(slowCheckInterval);
    };
  }, []);

  if (dismissed || (isOnline && !isSlow)) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -100, opacity: 0 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-[80] border-b border-border px-4 py-2",
          !isOnline ? "bg-danger/90 text-white" : "bg-warning/90 text-foreground",
        )}
        role="alert"
        aria-live="polite"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            {!isOnline ? <WifiOff className="size-4" /> : <Wifi className="size-4" />}
            <span className="text-sm font-medium">
              {isSlow ? "Slow network detected. Some features may be delayed." : "You're offline. Changes will sync when reconnected."}
            </span>
          </div>
          <button
            onClick={() => setDismissed(true)}
            className="flex size-7 shrink-0 items-center justify-center rounded-lg text-text-muted hover:bg-white/10 transition-colors"
            aria-label="Dismiss"
          >
            <X className="size-4" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}