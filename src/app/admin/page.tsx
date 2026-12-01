"use client";

import { useRequireAuth } from "@/hooks/useRequireAuth";

export default function AdminHome() {
  useRequireAuth({ requiredRole: "admin" });
  return (
    <div className="rounded-2xl border border-border bg-surface p-8 text-center">
      <h1 className="font-display text-2xl font-bold">Admin</h1>
      <p className="mt-2 text-text-muted">Orders, products, customers and sellers live here.</p>
    </div>
  );
}
