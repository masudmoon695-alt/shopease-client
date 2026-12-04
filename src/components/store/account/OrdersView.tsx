"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const STATUSES = ["all", "placed", "confirmed", "packed", "shipped", "delivered", "cancelled"];

const SAMPLE_ORDERS = [
  { id: "ORD-2024-001", status: "delivered", total: 45990, date: "2024-12-15", items: 2 },
  { id: "ORD-2024-002", status: "shipped", total: 12500, date: "2024-12-20", items: 1 },
  { id: "ORD-2024-003", status: "confirmed", total: 8990, date: "2024-12-22", items: 1 },
  { id: "ORD-2024-004", status: "placed", total: 34500, date: "2024-12-23", items: 3 },
  { id: "ORD-2024-005", status: "cancelled", total: 5600, date: "2024-12-18", items: 1 },
];

export function OrdersView() {
  const [status, setStatus] = useState("all");
  const { data: orders, isPending } = useQuery({
    queryKey: ["orders", status],
    queryFn: () => apiFetch<Record<string, unknown>[]>("/orders"),
  });

  const realOrders = Array.isArray(orders) ? orders : [];
  const hasRealOrders = realOrders.length > 0;
  const displayOrders = hasRealOrders ? realOrders : SAMPLE_ORDERS;
  
  const filtered = status === "all" ? displayOrders : displayOrders.filter((o) => (o.status ?? "").toString().toLowerCase() === status);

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
      {!hasRealOrders && !isPending && (
        <div className="rounded-xl border border-border bg-surface-2 p-4 text-sm text-text-muted">
          <p>Showing sample orders. Your real orders will appear here after purchase.</p>
        </div>
      )}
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
