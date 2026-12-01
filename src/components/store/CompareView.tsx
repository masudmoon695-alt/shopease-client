"use client";

import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { GitCompare } from "lucide-react";
import { apiFetch } from "@/lib/api/client";
import type { Product } from "@/lib/api/types";
import { ProductCard } from "@/components/store/ProductCard";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";
import { useCompareStore } from "@/stores/useCompareStore";

export function CompareView() {
  const router = useRouter();
  const productIds = useCompareStore((s) => s.productIds);
  const clear = useCompareStore((s) => s.clear);

  const { data: products, isPending } = useQuery({
    queryKey: ["products", "by-ids", productIds.join(",")],
    queryFn: () => apiFetch<Product[]>(`/products/by-ids?ids=${productIds.join(",")}`),
    enabled: productIds.length > 0,
  });

  if (productIds.length === 0) {
    return (
      <EmptyState
        icon={GitCompare}
        title="Nothing to compare yet"
        description="Tap the compare icon on any product to add it here. You can compare up to 4 products."
        action={<Button onClick={() => router.push("/products")}>Browse products</Button>}
      />
    );
  }

  if (productIds.length === 1) {
    const product = products?.[0];
    if (isPending) {
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-3 rounded-2xl border border-border bg-surface p-4">
            <Skeleton className="aspect-square w-full rounded-xl" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      );
    }
    if (!product) {
      return (
        <EmptyState icon={GitCompare} title="Product not found" description="The product you are comparing may no longer be available." />
      );
    }
    return (
      <div className="space-y-4">
        <p className="text-sm text-text-muted">Add up to 2 more products to compare side by side.</p>
        <ProductCard product={product} />
      </div>
    );
  }

  if (isPending) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="space-y-3 rounded-2xl border border-border bg-surface p-4">
            <Skeleton className="aspect-square w-full rounded-xl" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        ))}
      </div>
    );
  }

  const list = products ?? [];
  const columns = list.slice(0, 4);
  const allKeys = Array.from(new Set(columns.flatMap((p) => Object.keys(p.specifications ?? {}))));

  if (columns.length < 2) {
    return (
      <EmptyState icon={GitCompare} title="Not enough products" description="Compare needs at least 2 products to show a side-by-side view." />
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {columns.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
      {allKeys.length > 0 ? (
        <div className="overflow-hidden rounded-2xl border border-border bg-surface">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="w-40 border-b border-border px-5 py-3 text-left font-medium text-text-muted">Specification</th>
                {columns.map((p) => (
                  <th key={p.id} className="border-b border-border px-5 py-3 text-left font-semibold last:border-0">
                    {p.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {allKeys.map((key) => (
                <tr key={key} className="border-b border-border last:border-0">
                  <th scope="row" className="border-b border-border px-5 py-3 text-left font-medium text-text-muted last:border-0">
                    {key}
                  </th>
                  {columns.map((p) => (
                    <td key={p.id} className="border-b border-border px-5 py-3 font-medium last:border-0">
                      {String(p.specifications?.[key] ?? "—")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      <div className="flex justify-end">
        <button type="button" onClick={clear} className="text-sm font-medium text-text-muted underline-offset-4 hover:underline">
          Clear comparison
        </button>
      </div>
    </div>
  );
}
