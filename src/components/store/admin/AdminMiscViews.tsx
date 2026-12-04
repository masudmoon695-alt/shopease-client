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
  const realOrders = Array.isArray(data) ? data : [];
  const hasRealOrders = realOrders.length > 0;
  
  const SAMPLE_ORDERS = [
    { id: "ORD-2024-001", status: "delivered", total: 45990, payment_status: "paid", date: "2024-12-15", customer: "Rahim Uddin" },
    { id: "ORD-2024-002", status: "shipped", total: 12500, payment_status: "paid", date: "2024-12-20", customer: "Karim Hassan" },
    { id: "ORD-2024-003", status: "packed", total: 8990, payment_status: "paid", date: "2024-12-22", customer: "Fatima Begum" },
    { id: "ORD-2024-004", status: "confirmed", total: 34500, payment_status: "unpaid", date: "2024-12-23", customer: "Abdul Karim" },
    { id: "ORD-2024-005", status: "placed", total: 5600, payment_status: "unpaid", date: "2024-12-24", customer: "Nasima Akter" },
  ];
  
  const displayOrders = hasRealOrders ? realOrders : SAMPLE_ORDERS;

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Orders</h1>
      {!hasRealOrders && (
        <div className="rounded-xl border border-border bg-surface-2 p-4 text-sm text-text-muted">
          <p>Showing sample orders. Real orders will appear here when customers purchase.</p>
        </div>
      )}
      <Table columns={["ID", "Customer", "Status", "Total", "Payment", "Date"]} rows={displayOrders.map((o) => [o.id, o.customer, o.status ?? "placed", `৳ ${Number(o.total ?? 0).toLocaleString()}`, o.payment_status ?? "—", o.date])} />
    </div>
  );
}

export function AdminCustomersView() {
  const { data } = useQuery({ queryKey: ["admin", "customers"], queryFn: () => apiFetch<Record<string, unknown>[]>("/admin/customers") });
  const realCustomers = Array.isArray(data) ? data : [];
  const hasRealCustomers = realCustomers.length > 0;
  
  const SAMPLE_CUSTOMERS = [
    { id: "USR-001", name: "Rahim Uddin", email: "rahim@example.com", active: true },
    { id: "USR-002", name: "Karim Hassan", email: "karim@example.com", active: true },
    { id: "USR-003", name: "Fatima Begum", email: "fatima@example.com", active: true },
    { id: "USR-004", name: "Abdul Karim", email: "abdul@example.com", active: false },
  ];
  
  const displayCustomers = hasRealCustomers ? realCustomers : SAMPLE_CUSTOMERS;

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Customers</h1>
      {!hasRealCustomers && (
        <div className="rounded-xl border border-border bg-surface-2 p-4 text-sm text-text-muted">
          <p>Showing sample customers. Real customers will appear here after registration.</p>
        </div>
      )}
      <Table columns={["ID", "Name", "Email", "Active"]} rows={displayCustomers.map((c) => [c.id, c.name, c.email, c.active ? "Yes" : "No"])} />
    </div>
  );
}

export function AdminSellersView() {
  const { data } = useQuery({ queryKey: ["admin", "sellers"], queryFn: () => apiFetch<Record<string, unknown>[]>("/admin/sellers") });
  const realSellers = Array.isArray(data) ? data : [];
  const hasRealSellers = realSellers.length > 0;
  
  const SAMPLE_SELLERS = [
    { id: "SEL-001", shop_name: "Dhaka PC Hub", status: "approved", active: true },
    { id: "SEL-002", shop_name: "Tech Valley BD", status: "approved", active: true },
    { id: "SEL-003", shop_name: "Gamer's Paradise", status: "pending", active: false },
    { id: "SEL-004", shop_name: "Laptop World", status: "rejected", active: false },
  ];
  
  const displaySellers = hasRealSellers ? realSellers : SAMPLE_SELLERS;

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Sellers</h1>
      {!hasRealSellers && (
        <div className="rounded-xl border border-border bg-surface-2 p-4 text-sm text-text-muted">
          <p>Showing sample sellers. Real sellers will appear here after application.</p>
        </div>
      )}
      <Table columns={["ID", "Shop Name", "Status", "Active"]} rows={displaySellers.map((s) => [s.id, s.shop_name, s.status, s.active ? "Yes" : "No"])} />
    </div>
  );
}

export function AdminReviewsView() {
  const { data } = useQuery({ queryKey: ["admin", "reviews"], queryFn: () => apiFetch<Record<string, unknown>[]>("/admin/reviews") });
  const realReviews = Array.isArray(data) ? data : [];
  const hasRealReviews = realReviews.length > 0;
  
  const SAMPLE_REVIEWS = [
    { id: "REV-001", rating: 5, comment: "Excellent product, fast delivery!" },
    { id: "REV-002", rating: 4, comment: "Good quality, but packaging could be better." },
    { id: "REV-003", rating: 5, comment: "Best price in Bangladesh for RTX 4070." },
    { id: "REV-004", rating: 3, comment: "Average experience, delivery was late." },
  ];
  
  const displayReviews = hasRealReviews ? realReviews : SAMPLE_REVIEWS;

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Reviews</h1>
      {!hasRealReviews && (
        <div className="rounded-xl border border-border bg-surface-2 p-4 text-sm text-text-muted">
          <p>Showing sample reviews. Real reviews will appear here when customers leave feedback.</p>
        </div>
      )}
      <Table columns={["ID", "Rating", "Comment"]} rows={displayReviews.map((r) => [r.id, r.rating ?? "—", r.comment ?? ""])} />
    </div>
  );
}

export function AdminCouponsView() {
  const { data } = useQuery({ queryKey: ["admin", "coupons"], queryFn: () => apiFetch<Record<string, unknown>[]>("/admin/coupons") });
  const realCoupons = Array.isArray(data) ? data : [];
  const hasRealCoupons = realCoupons.length > 0;
  
  const SAMPLE_COUPONS = [
    { id: "CPN-001", code: "WELCOME10", discount: "10%", active: true },
    { id: "CPN-002", code: "EID20", discount: "20%", active: true },
    { id: "CPN-003", code: "FLASH50", discount: "৳500", active: false },
  ];
  
  const displayCoupons = hasRealCoupons ? realCoupons : SAMPLE_COUPONS;

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Coupons</h1>
      {!hasRealCoupons && (
        <div className="rounded-xl border border-border bg-surface-2 p-4 text-sm text-text-muted">
          <p>Showing sample coupons. Real coupons will appear here after creation.</p>
        </div>
      )}
      <Table columns={["ID", "Code", "Discount", "Active"]} rows={displayCoupons.map((c) => [c.id, c.code, c.discount, c.active ? "Yes" : "No"])} />
    </div>
  );
}

export function AdminContactView() {
  const { data } = useQuery({ queryKey: ["admin", "contact"], queryFn: () => apiFetch<Record<string, unknown>[]>("/admin/contact") });
  const realContacts = Array.isArray(data) ? data : [];
  const hasRealContacts = realContacts.length > 0;
  
  const SAMPLE_CONTACTS = [
    { id: "MSG-001", name: "Ahmed Khan", email: "ahmed@example.com", message: "When will RTX 4080 be back in stock?" },
    { id: "MSG-002", name: "Sadia Rahman", email: "sadia@example.com", message: "My order ORD-2024-001 hasn't shipped yet." },
    { id: "MSG-003", name: "Mohammad Ali", email: "mohammad@example.com", message: "Do you offer bulk discounts for PC builds?" },
  ];
  
  const displayContacts = hasRealContacts ? realContacts : SAMPLE_CONTACTS;

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Contact messages</h1>
      {!hasRealContacts && (
        <div className="rounded-xl border border-border bg-surface-2 p-4 text-sm text-text-muted">
          <p>Showing sample messages. Real messages will appear here when customers contact support.</p>
        </div>
      )}
      <Table columns={["ID", "Name", "Email", "Message"]} rows={displayContacts.map((m) => [m.id, m.name, m.email, m.message])} />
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
