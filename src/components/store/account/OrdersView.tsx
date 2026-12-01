"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const STATUSES = ["all", "placed", "confirmed", "packed", "shipped", "delivered", "cancelled"];

export function OrdersView() {
  const [status, setStatus] = useState("all");
  const { data: orders, isPending } = useQuery({
    queryKey: ["orders", status],
    queryFn: () => apiFetch<Record<string, unknown>[]>("/orders"),
  });

  const list = Array.isArray(orders) ? orders : [];
  const filtered = status === "all" ? list : list.filter((o) => (o.status ?? "").toString().toLowerCase() === status);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold tracking-tight">Orders</h1>
        <Link href="/account/track">
          <Button variant="outline">Track an order</Button>
        </Link>
      </div>
      <div className="flex flex-wrap gap-2">
        {STATUSES.map((s) => (
          <button key={s} type="button" onClick={() => setStatus(s)} className={`rounded-full px-4 py-1.5 text-sm font-medium ${status === s ? "bg-primary text-white" : "bg-surface-2 text-text-muted"}`}>
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>
      {isPending ? <p className="text-sm text-text-muted">Loading orders...</p> : null}
      {!isPending && filtered.length === 0 ? <p className="text-sm text-text-muted">No orders found.</p> : null}
      <ul className="space-y-3">
        {filtered.map((o: Record<string, unknown>) => (
          <li key={String(o.id)} className="flex items-center justify-between rounded-2xl border border-border bg-surface p-4">
            <div>
              <p className="font-semibold">Order #{String(o.id)}</p>
              <p className="text-sm text-text-muted">{String(o.status ?? "Placed")} · {o.total ? `৳ ${Number(o.total).toLocaleString()}` : ""}</p>
            </div>
            <Link href={`/account/orders/${String(o.id)}`} className="text-sm font-medium text-primary underline-offset-4 hover:underline">View</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
