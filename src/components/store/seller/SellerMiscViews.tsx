"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export function SellerInventoryView() {
  const { data } = useQuery({ queryKey: ["seller", "products"], queryFn: () => apiFetch<Record<string, unknown>[]>("/seller/products") });
  const list = Array.isArray(data) ? data : [];
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Inventory</h1>
      <div className="overflow-hidden rounded-2xl border border-border bg-surface">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border"><th className="px-4 py-3 text-left font-medium text-text-muted">Product</th><th className="px-4 py-3 text-left font-medium text-text-muted">Stock</th><th className="px-4 py-3 text-left font-medium text-text-muted">Threshold</th></tr></thead>
          <tbody>
            {list.map((p: Record<string, unknown>) => (
              <tr key={String(p.id)} className="border-b border-border last:border-0">
                <td className="px-4 py-3 font-medium">{String(p.title ?? "")}</td>
                <td className="px-4 py-3">{String(p.stock ?? 0)}</td>
                <td className="px-4 py-3">{String(p.low_stock_threshold ?? "—")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function SellerOrdersView() {
  const { data } = useQuery({ queryKey: ["seller", "orders"], queryFn: () => apiFetch<Record<string, unknown>[]>("/seller/orders") });
  const list = Array.isArray(data) ? data : [];
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Orders</h1>
      {list.length === 0 ? <p className="text-sm text-text-muted">No orders yet.</p> : null}
      <ul className="space-y-3">
        {list.map((o: Record<string, unknown>) => (
          <li key={String(o.id)} className="rounded-2xl border border-border bg-surface p-4">
            <p className="font-semibold">Order #{String(o.id)}</p>
            <p className="text-sm text-text-muted">{String(o.status ?? "placed")}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SellerReviewsView() {
  const { data } = useQuery({ queryKey: ["seller", "reviews"], queryFn: () => apiFetch<Record<string, unknown>[]>("/seller/reviews") });
  const list = Array.isArray(data) ? data : [];
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Reviews</h1>
      {list.length === 0 ? <p className="text-sm text-text-muted">No reviews yet.</p> : null}
      <ul className="space-y-3">
        {list.map((r: Record<string, unknown>) => (
          <li key={String(r.id)} className="rounded-2xl border border-border bg-surface p-4">
            <p className="text-sm">{String(r.comment ?? "")}</p>
            <p className="mt-1 text-xs text-text-muted">Rating: {String(r.rating ?? "—")}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SellerEarningsView() {
  const { data } = useQuery({ queryKey: ["seller", "earnings"], queryFn: () => apiFetch<Record<string, unknown>>("/seller/earnings") });
  const d = (data ?? {}) as Record<string, unknown>;
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Earnings</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total revenue", value: d.total_revenue ?? d.revenue ?? 0 },
          { label: "This month", value: d.this_month ?? d.monthly_revenue ?? 0 },
          { label: "Pending payout", value: d.pending_payout ?? d.pending ?? 0 },
        ].map((k) => (
          <div key={k.label} className="rounded-2xl border border-border bg-surface p-5">
            <p className="text-sm text-text-muted">{k.label}</p>
            <p className="mt-2 font-display text-2xl font-bold">৳ {Number(k.value).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SellerShopView() {
  const queryClient = useQueryClient();
  const { data: profile } = useQuery({ queryKey: ["seller", "profile"], queryFn: () => apiFetch<Record<string, unknown>>("/seller/profile") });
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    if (profile) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setName(String(profile.shop_name ?? profile.name ?? ""));
      setDescription(String(profile.description ?? ""));
      setPhone(String(profile.phone ?? ""));
      setAddress(String(profile.address ?? ""));
    }
  }, [profile]);

  const mutation = useMutation({
    mutationFn: async () => apiFetch("/seller/profile", { method: "PATCH", body: { shop_name: name, description, phone, address } }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["seller", "profile"] });
      toast.success("Shop profile updated.");
    },
    onError: (err: Error) => toast.error(err.message || "Could not update shop."),
  });

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Shop profile</h1>
      <form className="space-y-4 rounded-2xl border border-border bg-surface p-6" onSubmit={(e) => { e.preventDefault(); mutation.mutate(); }}>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Shop name</label>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Description</label>
          <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Phone</label>
          <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Address</label>
          <Input value={address} onChange={(e) => setAddress(e.target.value)} />
        </div>
        <Button type="submit" disabled={mutation.isPending}>{mutation.isPending ? "Saving..." : "Save changes"}</Button>
      </form>
    </div>
  );
}

export function SellerSettingsView() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const { data: user } = useQuery({ queryKey: ["me"], queryFn: () => apiFetch<Record<string, unknown>>("/me") });
  useEffect(() => {
    if (user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setName(String(user.name ?? ""));
      setPhone(String(user.phone ?? ""));
    }
  }, [user]);
  const mutation = useMutation({
    mutationFn: async () => apiFetch("/me", { method: "PATCH", body: { name, phone } }),
    onSuccess: () => toast.success("Settings saved."),
    onError: (err: Error) => toast.error(err.message || "Could not save settings."),
  });
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Settings</h1>
      <form className="space-y-4 rounded-2xl border border-border bg-surface p-6" onSubmit={(e) => { e.preventDefault(); mutation.mutate(); }}>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Name</label>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Phone</label>
          <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
        <Button type="submit" disabled={mutation.isPending}>{mutation.isPending ? "Saving..." : "Save"}</Button>
      </form>
    </div>
  );
}
