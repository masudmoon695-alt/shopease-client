"use client";

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function SellerProductsView() {
  const { data: products, isPending } = useQuery({ queryKey: ["seller", "products"], queryFn: () => apiFetch<Record<string, unknown>[]>("/seller/products") });
  const list = Array.isArray(products) ? products : [];
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold tracking-tight">Products</h1>
        <Link href="/seller/products/new"><Button>Add product</Button></Link>
      </div>
      {isPending ? <p className="text-sm text-text-muted">Loading...</p> : null}
      {!isPending && list.length === 0 ? <p className="text-sm text-text-muted">No products yet.</p> : null}
      <div className="overflow-hidden rounded-2xl border border-border bg-surface">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="px-4 py-3 text-left font-medium text-text-muted">Title</th>
              <th className="px-4 py-3 text-left font-medium text-text-muted">Price</th>
              <th className="px-4 py-3 text-left font-medium text-text-muted">Stock</th>
              <th className="px-4 py-3 text-left font-medium text-text-muted">Status</th>
            </tr>
          </thead>
          <tbody>
            {list.map((p: Record<string, unknown>) => (
              <tr key={String(p.id)} className="border-b border-border last:border-0">
                <td className="px-4 py-3 font-medium">{String(p.title ?? "")}</td>
                <td className="px-4 py-3">৳ {Number(p.price ?? 0).toLocaleString()}</td>
                <td className="px-4 py-3">{String(p.stock ?? 0)}</td>
                <td className="px-4 py-3">{String(p.status ?? "active")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
