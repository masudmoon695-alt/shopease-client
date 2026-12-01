"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import { useCartStore } from "@/stores/useCartStore";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Banknote, CreditCard, Smartphone } from "lucide-react";

const PAYMENT_METHODS = [
  { id: "cod", label: "Cash on Delivery", icon: Banknote, description: "Pay when your order arrives." },
  { id: "bkash", label: "bKash", icon: Smartphone, description: "Pay with your bKash wallet." },
  { id: "nagad", label: "Nagad", icon: Smartphone, description: "Pay with your Nagad wallet." },
  { id: "visa", label: "Visa", icon: CreditCard, description: "Pay with your Visa card." },
  { id: "mastercard", label: "Mastercard", icon: CreditCard, description: "Pay with your Mastercard." },
  { id: "test", label: "Test payment", icon: CreditCard, description: "Sandbox test payment." },
];

export function CheckoutView() {
  useRequireAuth({});
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clear);

  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [division, setDivision] = useState("");
  const [district, setDistrict] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");

  const ids = items.map((i) => i.productId).join(",");
  const { data: products, isPending } = useQuery({
    queryKey: ["products", "by-ids", ids],
    queryFn: () => apiFetch<Record<string, unknown>[]>(`/products/by-ids?ids=${ids}`),
    enabled: items.length > 0,
  });

  const productsList = (products ?? []) as { id: string; slug?: string; title?: string; price?: number; discount_price?: number }[];
  const subtotal = items.reduce((sum, item) => {
    const p = productsList.find((pr) => (pr.slug ?? pr.id) === item.productId);
    return sum + ((p?.discount_price ?? p?.price) ?? 0) * item.qty;
  }, 0);

  useEffect(() => {
    if (items.length === 0) {
      router.replace("/cart");
    }
  }, [items.length, router]);

  const validateAddress = () => {
    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      toast.error("Please fill in your name, phone and full address.");
      return false;
    }
    return true;
  };

  const placeOrder = async () => {
    if (!validateAddress()) return;
    setSubmitting(true);
    try {
      const order = await apiFetch<{ id?: string; orderId?: string } | string>("/orders", {
        method: "POST",
        body: {
          items: items.map((i) => ({ productId: i.productId, qty: i.qty })),
          address: { fullName, phone, division, district, address, notes },
          paymentMethod,
        },
      });
      const orderId = typeof order === "string" ? order : (order.id ?? order.orderId ?? "");
      if (!orderId) {
        toast.error("Order placed but no order ID was returned. Please check your orders.");
        return;
      }
      clearCart();
      if (paymentMethod === "cod") {
        router.push(`/payment/success?orderId=${encodeURIComponent(orderId)}&method=cod`);
        return;
      }
      const payment = await apiFetch<{ gatewayUrl?: string; url?: string }>(`/payments/init`, {
        method: "POST",
        body: { orderId, method: paymentMethod },
      });
      const gatewayUrl = payment.gatewayUrl ?? payment.url;
      if (gatewayUrl) {
        window.location.assign(gatewayUrl);
      } else {
        router.push(`/payment/fail?orderId=${encodeURIComponent(orderId)}`);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not place your order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const steps = [
    { id: 1, label: "Address" },
    { id: 2, label: "Payment" },
    { id: 3, label: "Review" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold tracking-tight">Checkout</h1>
        <p className="mt-1 text-sm text-text-muted">Complete your order in three simple steps.</p>
      </div>

      <ol className="flex items-center gap-3 text-sm">
        {steps.map((s, idx) => (
          <li key={s.id} className="flex items-center gap-3">
            <span className={`flex size-8 items-center justify-center rounded-full font-semibold ${step >= s.id ? "bg-primary text-white" : "bg-surface-2 text-text-muted"}`}>{s.id}</span>
            <span className={step >= s.id ? "font-semibold" : "text-text-muted"}>{s.label}</span>
            {idx < steps.length - 1 ? <span className="h-px w-6 bg-border" /> : null}
          </li>
        ))}
      </ol>

      {step === 1 ? (
        <section className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="font-display text-xl font-semibold">Delivery address</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="co-name" className="mb-1.5 block text-sm font-medium">Full name</label>
              <Input id="co-name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
            </div>
            <div>
              <label htmlFor="co-phone" className="mb-1.5 block text-sm font-medium">Phone</label>
              <Input id="co-phone" value={phone} onChange={(e) => setPhone(e.target.value)} required />
            </div>
            <div>
              <label htmlFor="co-division" className="mb-1.5 block text-sm font-medium">Division</label>
              <Input id="co-division" value={division} onChange={(e) => setDivision(e.target.value)} />
            </div>
            <div>
              <label htmlFor="co-district" className="mb-1.5 block text-sm font-medium">District</label>
              <Input id="co-district" value={district} onChange={(e) => setDistrict(e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="co-address" className="mb-1.5 block text-sm font-medium">Full address</label>
              <Input id="co-address" value={address} onChange={(e) => setAddress(e.target.value)} required />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="co-notes" className="mb-1.5 block text-sm font-medium">Notes (optional)</label>
              <Input id="co-notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>
          </div>
          <div className="mt-6 flex justify-end">
            <Button onClick={() => (validateAddress() ? setStep(2) : undefined)}>Continue to payment</Button>
          </div>
        </section>
      ) : null}

      {step === 2 ? (
        <section className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="font-display text-xl font-semibold">Payment method</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {PAYMENT_METHODS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setPaymentMethod(m.id)}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors ${paymentMethod === m.id ? "border-primary bg-primary-soft" : "border-border bg-surface hover:bg-surface-2"}`}
              >
                <m.icon className="mt-0.5 size-5 shrink-0 text-primary" />
                <div>
                  <p className="font-semibold">{m.label}</p>
                  <p className="text-sm text-text-muted">{m.description}</p>
                </div>
              </button>
            ))}
          </div>
          <div className="mt-6 flex justify-between">
            <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
            <Button onClick={() => setStep(3)}>Review order</Button>
          </div>
        </section>
      ) : null}

      {step === 3 ? (
        <section className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="font-display text-xl font-semibold">Review and place order</h2>
          <div className="mt-5 space-y-4">
            <div className="rounded-xl border border-border bg-surface-2 p-4">
              <p className="text-sm font-semibold">Deliver to</p>
              <p className="mt-1 text-sm text-text-muted">{fullName} · {phone}</p>
              <p className="text-sm text-text-muted">{address}{district ? `, ${district}` : ""}{division ? `, ${division}` : ""}</p>
            </div>
            <div className="rounded-xl border border-border bg-surface-2 p-4">
              <p className="text-sm font-semibold">Payment</p>
              <p className="mt-1 text-sm text-text-muted">{PAYMENT_METHODS.find((m) => m.id === paymentMethod)?.label}</p>
            </div>
            <div className="rounded-xl border border-border bg-surface-2 p-4">
              <p className="text-sm font-semibold">Items ({items.length})</p>
              <p className="mt-1 text-sm text-text-muted">Subtotal: ৳ {subtotal.toLocaleString()}</p>
            </div>
          </div>
          <div className="mt-6 flex justify-between">
            <Button variant="ghost" onClick={() => setStep(2)} disabled={submitting}>Back</Button>
            <Button onClick={placeOrder} disabled={submitting || isPending}>
              {submitting ? "Placing order..." : "Place order"}
            </Button>
          </div>
        </section>
      ) : null}
    </div>
  );
}
