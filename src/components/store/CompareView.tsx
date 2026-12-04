"use client";

import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { GitCompare } from "lucide-react";
import { getProductsByIds } from "@/lib/api/products";
import { useMounted } from "@/hooks/useMounted";
import { ProductCard, ProductCardSkeleton } from "@/components/store/ProductCard";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { useCompareStore } from "@/stores/useCompareStore";

export function CompareView() {
  const mounted = useMounted();
  const router = useRouter();
  const productIds = useCompareStore((s) => s.productIds);
  const clear = useCompareStore((s) => s.clear);

  const { data: products, isPending } = useQuery({
    queryKey: ["products", "by-ids", productIds.join(",")],
    queryFn: () => getProductsByIds(productIds),
    enabled: mounted && productIds.length > 0,
  });

  if (!mounted) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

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
          <ProductCardSkeleton />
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
        <p className="text-sm text-text-muted">Add at least 1 more product to compare side by side.</p>
        <div className="max-w-xs">
          <ProductCard product={product} />
        </div>
      </div>
    );
  }

  if (isPending) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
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
        <div className="overflow-x-auto rounded-2xl border border-border bg-surface shadow-card">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="w-44 border-b border-border bg-surface-2/60 px-5 py-3 text-left font-bold text-text-muted">
                  Specification
                </th>
                {columns.map((p) => (
                  <th key={p.id} className="border-b border-border px-5 py-3 text-left font-display font-bold">
                    {p.title}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {allKeys.map((key) => (
                <tr key={key} className="border-b border-border last:border-0">
                  <th scope="row" className="bg-surface-2/30 px-5 py-3 text-left font-semibold text-text-muted">
                    {key}
                  </th>
                  {columns.map((p) => (
                    <td key={p.id} className="px-5 py-3 font-medium">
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
        <Button variant="ghost" size="sm" onClick={clear}>
          Clear comparison
        </Button>
      </div>
    </div>
  );
}
