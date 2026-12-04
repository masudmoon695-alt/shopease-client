"use client";

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import Link from "next/link";
import { Package, ShoppingBag, Star, TrendingUp } from "lucide-react";

export function SellerOverview() {
  const { data } = useQuery({ queryKey: ["seller", "dashboard"], queryFn: () => apiFetch<Record<string, unknown>>("/seller/dashboard") });
  const d = (data ?? {}) as Record<string, unknown>;
  const hasRealData = Object.keys(d).length > 0;
  
  const SAMPLE_DATA = {
    revenue: 1254500,
    orders: 47,
    products: 5,
    rating: 4.8,
  };
  
  const kpis = [
    { label: "Revenue", value: hasRealData ? (d.revenue ?? d.total_revenue ?? 0) : SAMPLE_DATA.revenue, icon: TrendingUp },
    { label: "Orders", value: hasRealData ? (d.orders ?? d.total_orders ?? 0) : SAMPLE_DATA.orders, icon: ShoppingBag },
    { label: "Products", value: hasRealData ? (d.products ?? d.total_products ?? 0) : SAMPLE_DATA.products, icon: Package },
    { label: "Rating", value: hasRealData ? (d.rating ?? d.average_rating ?? 0) : SAMPLE_DATA.rating, icon: Star },
  ];
  
  return (
    <div className="space-y-6">
      {!hasRealData && (
        <div className="rounded-xl border border-border bg-surface-2 p-4 text-sm text-text-muted">
          <p>Showing sample stats. Real data will appear here after sales.</p>
        </div>
      )}
      <div className="flex items-center justify-between">
        <Link href="/seller/products"><ButtonLink label="Manage products" /></Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-2xl border border-border bg-surface p-5">
            <div className="flex items-center gap-3">
              <k.icon className="size-5 text-primary" />
              <p className="text-sm text-text-muted">{k.label}</p>
            </div>
            <p className="mt-2 font-display text-2xl font-bold">{String(k.value)}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { href: "/seller/products", label: "Products" },
          { href: "/seller/inventory", label: "Inventory" },
          { href: "/seller/orders", label: "Orders" },
          { href: "/seller/reviews", label: "Reviews" },
          { href: "/seller/earnings", label: "Earnings" },
          { href: "/seller/shop", label: "Shop profile" },
          { href: "/seller/settings", label: "Settings" },
        ].map((l) => (
          <Link key={l.href} href={l.href} className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:bg-surface-2">
            <p className="font-semibold">{l.label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

function ButtonLink({ label }: { label: string }) {
  return <span className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white">{label}</span>;
}
