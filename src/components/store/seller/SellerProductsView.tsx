"use client";

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function SellerProductsView() {
  const { data: products, isPending } = useQuery({ queryKey: ["seller", "products"], queryFn: () => apiFetch<Record<string, unknown>[]>("/seller/products") });
  const realProducts = Array.isArray(products) ? products : [];
  const hasRealProducts = realProducts.length > 0;
  
  const SAMPLE_PRODUCTS = [
    { id: "PRD-001", title: "NVIDIA GeForce RTX 4070 Ti 12GB", price: 89990, stock: 15, status: "active" },
    { id: "PRD-002", title: "AMD Ryzen 7 7800X3D Processor", price: 42500, stock: 8, status: "active" },
    { id: "PRD-003", title: "Corsair Vengeance 32GB DDR5-6000", price: 14990, stock: 25, status: "active" },
    { id: "PRD-004", title: "Samsung 990 Pro 2TB NVMe SSD", price: 18500, stock: 12, status: "low_stock" },
    { id: "PRD-005", title: "ASUS ROG Strix Z790-E Motherboard", price: 38990, stock: 5, status: "draft" },
  ];
  
  const displayProducts = hasRealProducts ? realProducts : SAMPLE_PRODUCTS;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold tracking-tight">Products</h1>
        <Link href="/seller/products/new"><Button>Add product</Button></Link>
      </div>
      {!hasRealProducts && !isPending && (
        <div className="rounded-xl border border-border bg-surface-2 p-4 text-sm text-text-muted">
          <p>Showing sample products. Your real products will appear here after adding.</p>
        </div>
      )}
      {isPending ? <p className="text-sm text-text-muted">Loading...</p> : null}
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
            {displayProducts.map((p: Record<string, unknown>) => (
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
