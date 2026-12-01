"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const accepted = typeof window !== "undefined" && localStorage.getItem("shopease-cookie-accepted") === "1";
    if (!accepted) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisible(true);
    }
  }, []);
  if (!visible) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-surface/95 p-4 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-text-muted">
          We use cookies to keep you signed in and to improve your shopping experience. By continuing, you agree to our cookie policy.
        </p>
        <div className="flex gap-2">
          <Button
            size="sm"
            onClick={() => {
              localStorage.setItem("shopease-cookie-accepted", "1");
              setVisible(false);
            }}
          >
            Accept
          </Button>
          <button
            type="button"
            aria-label="Dismiss cookie notice"
            onClick={() => setVisible(false)}
            className="flex size-9 items-center justify-center rounded-lg text-text-muted hover:bg-surface-2"
          >
            <X className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
