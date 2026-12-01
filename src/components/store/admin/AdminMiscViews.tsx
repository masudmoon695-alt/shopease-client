"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

function Table({ columns, rows }: { columns: string[]; rows: unknown[][] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            {columns.map((c) => (
              <th key={c} className="px-4 py-3 text-left font-medium text-text-muted">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-border last:border-0">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3">{String(cell ?? "")}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AdminOverview() {
  const { data } = useQuery({ queryKey: ["admin", "dashboard"], queryFn: () => apiFetch<Record<string, unknown>>("/admin/dashboard") });
  const d = (data ?? {}) as Record<string, unknown>;
  const kpis = [
    { label: "Revenue", value: d.revenue ?? d.total_revenue ?? 0 },
    { label: "Orders", value: d.orders ?? d.total_orders ?? 0 },
    { label: "Customers", value: d.customers ?? d.total_customers ?? 0 },
    { label: "Sellers", value: d.sellers ?? d.total_sellers ?? 0 },
    { label: "Products", value: d.products ?? d.total_products ?? 0 },
  ];
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Admin dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-2xl border border-border bg-surface p-5">
            <p className="text-sm text-text-muted">{k.label}</p>
            <p className="mt-2 font-display text-2xl font-bold">{String(k.value)}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { href: "/admin/products", label: "Products" },
          { href: "/admin/categories", label: "Categories" },
          { href: "/admin/inventory", label: "Inventory" },
          { href: "/admin/orders", label: "Orders" },
          { href: "/admin/customers", label: "Customers" },
          { href: "/admin/sellers", label: "Sellers" },
          { href: "/admin/reviews", label: "Reviews" },
          { href: "/admin/coupons", label: "Coupons" },
          { href: "/admin/contact", label: "Contact messages" },
          { href: "/admin/settings", label: "Settings" },
          { href: "/admin/profile", label: "Profile" },
        ].map((l) => (
          <Link key={l.href} href={l.href} className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:bg-surface-2">
            <p className="font-semibold">{l.label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function AdminProductsView() {
  const { data } = useQuery({ queryKey: ["admin", "products"], queryFn: () => apiFetch<Record<string, unknown>[]>("/admin/products") });
  const list = Array.isArray(data) ? data : [];
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Products</h1>
      <Table columns={["ID", "Title", "Price", "Stock", "Status"]} rows={list.map((p) => [p.id, p.title, `৳ ${Number(p.price ?? 0).toLocaleString()}`, p.stock ?? 0, p.status ?? "active"])} />
    </div>
  );
}

export function AdminCategoriesView() {
  const { data } = useQuery({ queryKey: ["admin", "categories"], queryFn: () => apiFetch<Record<string, unknown>[]>("/admin/categories") });
  const list = Array.isArray(data) ? data : [];
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Categories</h1>
      <Table columns={["ID", "Name", "Slug"]} rows={list.map((c) => [c.id, c.name, c.slug])} />
    </div>
  );
}

export function AdminInventoryView() {
  const { data } = useQuery({ queryKey: ["admin", "low-stock"], queryFn: () => apiFetch<Record<string, unknown>[]>("/admin/low-stock") });
  const list = Array.isArray(data) ? data : [];
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Inventory (low stock)</h1>
      <Table columns={["ID", "Title", "Stock"]} rows={list.map((p) => [p.id, p.title, p.stock ?? 0])} />
    </div>
  );
}

export function AdminOrdersView() {
  const { data } = useQuery({ queryKey: ["admin", "orders"], queryFn: () => apiFetch<Record<string, unknown>[]>("/admin/orders") });
  const list = Array.isArray(data) ? data : [];
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Orders</h1>
      <Table columns={["ID", "Status", "Total", "Payment"]} rows={list.map((o) => [o.id, o.status ?? "placed", `৳ ${Number(o.total ?? 0).toLocaleString()}`, o.payment_status ?? "—"])} />
    </div>
  );
}

export function AdminCustomersView() {
  const { data } = useQuery({ queryKey: ["admin", "customers"], queryFn: () => apiFetch<Record<string, unknown>[]>("/admin/customers") });
  const list = Array.isArray(data) ? data : [];
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Customers</h1>
      <Table columns={["ID", "Name", "Email", "Active"]} rows={list.map((c) => [c.id, c.name, c.email, c.is_active ?? c.active ?? "—"])} />
    </div>
  );
}

export function AdminSellersView() {
  const { data } = useQuery({ queryKey: ["admin", "sellers"], queryFn: () => apiFetch<Record<string, unknown>[]>("/admin/sellers") });
  const list = Array.isArray(data) ? data : [];
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Sellers</h1>
      <Table columns={["ID", "Name", "Status", "Active"]} rows={list.map((s) => [s.id, s.name ?? s.shop_name, s.seller_status ?? s.status, s.is_active ?? s.active ?? "—"])} />
    </div>
  );
}

export function AdminReviewsView() {
  const { data } = useQuery({ queryKey: ["admin", "reviews"], queryFn: () => apiFetch<Record<string, unknown>[]>("/admin/reviews") });
  const list = Array.isArray(data) ? data : [];
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Reviews</h1>
      <Table columns={["ID", "Rating", "Comment"]} rows={list.map((r) => [r.id, r.rating ?? "—", r.comment ?? ""])} />
    </div>
  );
}

export function AdminCouponsView() {
  const { data } = useQuery({ queryKey: ["admin", "coupons"], queryFn: () => apiFetch<Record<string, unknown>[]>("/admin/coupons") });
  const list = Array.isArray(data) ? data : [];
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Coupons</h1>
      <Table columns={["ID", "Code", "Discount", "Active"]} rows={list.map((c) => [c.id, c.code, c.discount ?? c.value, c.is_active ?? c.active ?? "—"])} />
    </div>
  );
}

export function AdminContactView() {
  const { data } = useQuery({ queryKey: ["admin", "contact"], queryFn: () => apiFetch<Record<string, unknown>[]>("/admin/contact") });
  const list = Array.isArray(data) ? data : [];
  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Contact messages</h1>
      <Table columns={["ID", "Name", "Email", "Message"]} rows={list.map((m) => [m.id, m.name, m.email, m.message])} />
    </div>
  );
}

export function AdminSettingsView() {
  const queryClient = useQueryClient();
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
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["me"] });
      toast.success("Settings saved.");
    },
    onError: (err: Error) => toast.error(err.message || "Could not save."),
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
