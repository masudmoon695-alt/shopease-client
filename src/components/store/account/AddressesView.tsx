"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";

export function AddressesView() {
  const queryClient = useQueryClient();
  const { data: addresses } = useQuery({ queryKey: ["addresses"], queryFn: () => apiFetch<Record<string, unknown>[]>("/me/addresses") });
  const [form, setForm] = useState({ name: "", phone: "", division: "", district: "", address: "", notes: "" });
  const [saving, setSaving] = useState(false);

  const addAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiFetch("/me/addresses", { method: "POST", body: form });
      queryClient.invalidateQueries({ queryKey: ["addresses"] });
      setForm({ name: "", phone: "", division: "", district: "", address: "", notes: "" });
      toast.success("Address added.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not add address.");
    } finally {
      setSaving(false);
    }
  };

  const deleteAddress = async (id: string) => {
    try {
      await apiFetch(`/me/addresses/${id}`, { method: "DELETE" });
      queryClient.invalidateQueries({ queryKey: ["addresses"] });
      toast.success("Address removed.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not remove address.");
    }
  };

  const list = Array.isArray(addresses) ? addresses : [];

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-bold tracking-tight">Addresses</h1>
      <div className="rounded-2xl border border-border bg-surface p-6">
        <h2 className="font-display text-lg font-semibold">Add a new address</h2>
        <form className="mt-4 grid gap-3 sm:grid-cols-2" onSubmit={addAddress}>
          <Input placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <Input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
          <Input placeholder="Division" value={form.division} onChange={(e) => setForm({ ...form, division: e.target.value })} />
          <Input placeholder="District" value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} />
          <Input className="sm:col-span-2" placeholder="Full address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required />
          <Input className="sm:col-span-2" placeholder="Notes (optional)" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          <Button type="submit" disabled={saving} className="sm:col-span-2">{saving ? "Saving..." : "Add address"}</Button>
        </form>
      </div>
      <div className="space-y-3">
        {list.length === 0 ? <p className="text-sm text-text-muted">No saved addresses yet.</p> : null}
        {list.map((a: Record<string, unknown>) => (
          <div key={String(a.id)} className="flex items-start justify-between rounded-2xl border border-border bg-surface p-4">
            <div>
              <p className="font-semibold">{String(a.name ?? a.full_name ?? "")}</p>
              <p className="text-sm text-text-muted">{String(a.phone ?? "")}</p>
              <p className="text-sm text-text-muted">{String(a.address ?? "")}{a.district ? `, ${String(a.district)}` : ""}{a.division ? `, ${String(a.division)}` : ""}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={() => deleteAddress(String(a.id))} aria-label="Delete address">
              <Trash2 className="size-4 text-danger" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
