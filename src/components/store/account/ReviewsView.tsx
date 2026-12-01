"use client";

import { Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ReviewsView() {
  const router = useRouter();
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">My reviews</h1>
      <EmptyState icon={Star} title="No reviews yet" description="Reviews you write after delivered orders will appear here." action={<Button onClick={() => router.push("/account/orders")}>View orders</Button>} />
    </div>
  );
}

export function NotificationsView() {
  const { data: notifications, isPending } = useQuery({ queryKey: ["notifications"], queryFn: () => apiFetch<Record<string, unknown>[]>("/notifications") });
  const list = Array.isArray(notifications) ? notifications : [];
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Notifications</h1>
      {isPending ? <p className="text-sm text-text-muted">Loading...</p> : null}
      {!isPending && list.length === 0 ? <p className="text-sm text-text-muted">You have no notifications.</p> : null}
      <ul className="space-y-3">
        {list.map((n: Record<string, unknown>) => (
          <li key={String(n.id)} className="rounded-2xl border border-border bg-surface p-4">
            <p className="font-semibold">{String(n.title ?? "Notification")}</p>
            <p className="mt-1 text-sm text-text-muted">{String(n.message ?? n.body ?? "")}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function TrackOrderView() {
  const [orderId, setOrderId] = useState("");
  const [tracked, setTracked] = useState<string | null>(null);
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Track an order</h1>
      <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); setTracked(orderId.trim()); }}>
        <Input placeholder="Enter order ID" value={orderId} onChange={(e) => setOrderId(e.target.value)} required />
        <Button type="submit">Track</Button>
      </form>
      {tracked ? <p className="text-sm text-text-muted">Tracking for order #{tracked}. <a href={`/account/orders/${tracked}`} className="text-primary underline-offset-4 hover:underline">View details</a></p> : null}
    </div>
  );
}
