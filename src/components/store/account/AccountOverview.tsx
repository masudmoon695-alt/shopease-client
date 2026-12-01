"use client";

import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import { authClient } from "@/lib/auth";
import type { User } from "@/lib/api/types";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function AccountOverview() {
  const { data: session } = useQuery({ queryKey: ["auth", "session"], queryFn: async () => (await authClient.getSession()).data });
  const { data: orders } = useQuery({ queryKey: ["orders"], queryFn: () => apiFetch<Record<string, unknown>[]>("/orders") });
  const user = (session?.user ?? null) as User | null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-6">
        <div className="flex size-16 items-center justify-center rounded-full bg-primary-soft font-display text-2xl font-bold text-primary">
          {(user?.name ?? user?.email ?? "U").charAt(0).toUpperCase()}
        </div>
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">Welcome back, {user?.name ?? "there"}</h1>
          <p className="text-sm text-text-muted">{user?.email}</p>
        </div>
        <Link href="/account/profile" className="ml-auto">
          <Button variant="outline">Edit profile</Button>
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Orders", href: "/account/orders", value: Array.isArray(orders) ? orders.length : 0 },
          { label: "Wishlist", href: "/account/wishlist", value: "View" },
          { label: "Addresses", href: "/account/addresses", value: "Manage" },
          { label: "Notifications", href: "/account/notifications", value: "View" },
        ].map((c) => (
          <Link key={c.label} href={c.href} className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:bg-surface-2">
            <p className="text-sm text-text-muted">{c.label}</p>
            <p className="mt-1 font-display text-2xl font-bold">{c.value}</p>
          </Link>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-surface p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">Recent orders</h2>
          <Link href="/account/orders" className="text-sm font-medium text-primary underline-offset-4 hover:underline">View all</Link>
        </div>
        {Array.isArray(orders) && orders.length > 0 ? (
          <ul className="mt-4 divide-y divide-border">
            {orders.slice(0, 5).map((o: Record<string, unknown>) => (
              <li key={String(o.id)} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-semibold">Order #{String(o.id)}</p>
                  <p className="text-sm text-text-muted">{String(o.status ?? "Placed")}</p>
                </div>
                <Link href={`/account/orders/${String(o.id)}`} className="text-sm font-medium text-primary underline-offset-4 hover:underline">View</Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-sm text-text-muted">No orders yet. <Link href="/products" className="text-primary underline-offset-4 hover:underline">Start shopping</Link>.</p>
        )}
      </div>
    </div>
  );
}
