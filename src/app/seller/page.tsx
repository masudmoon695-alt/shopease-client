"use client";

import { SellerShell } from "@/components/shared/AccountShell";
import { useRequireAuth } from "@/hooks/useRequireAuth";

export default function SellerHome() {
  useRequireAuth({ requiredRole: "seller" });
  return (
    <SellerShell>
      <div className="rounded-2xl border border-border bg-surface p-8 text-center">
        <h1 className="font-display text-2xl font-bold">Seller dashboard</h1>
        <p className="mt-2 text-text-muted">Products, inventory, orders and earnings live here.</p>
      </div>
    </SellerShell>
  );
}
