"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import { Check, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PaymentResultProps {
  mode: "success" | "fail" | "cancel";
  orderId?: string;
}

export function PaymentResult({ mode, orderId }: PaymentResultProps) {
  const router = useRouter();
  const polled = useRef(false);

  const { data, isPending } = useQuery({
    queryKey: ["payments", "status", orderId],
    queryFn: () => apiFetch<Record<string, unknown>>(`/payments/status/${orderId}`, { method: "POST" }),
    enabled: Boolean(orderId),
    refetchInterval: mode === "success" ? 3000 : false,
  });

  const status = (data?.status ?? data?.paymentStatus ?? data?.payment_status ?? "").toString().toLowerCase();

  useEffect(() => {
    if (mode === "success" && status === "paid" && !polled.current) {
      polled.current = true;
    }
  }, [mode, status]);

  if (mode === "success") {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-success/15">
          <Check className="size-10 text-success" aria-hidden="true" />
        </div>
        <h1 className="mt-6 font-display text-4xl font-bold tracking-tight">Order placed</h1>
        <p className="mt-3 text-text-muted">
          {orderId ? `Your order #${orderId} has been received.` : "Your order has been received."}
        </p>
        {orderId ? <p className="mt-2 text-sm text-text-muted">Payment status: {isPending ? "checking..." : status || "pending"}</p> : null}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {orderId ? <Button onClick={() => router.push(`/account/orders/${orderId}`)}>Track order</Button> : null}
          <Button variant="secondary" onClick={() => router.push("/products")}>Continue shopping</Button>
        </div>
      </div>
    );
  }

  if (mode === "fail") {
    const retry = async () => {
      if (!orderId) return;
      try {
        const res = await apiFetch<Record<string, unknown>>(`/payments/retry/${orderId}`, { method: "POST" });
        const url = (res.gatewayUrl ?? res.url ?? res.gateway_url) as string | undefined;
        if (url) window.location.assign(url);
        else toastFallback();
      } catch {
        toastFallback();
      }
    };
    const toastFallback = () => {
      // eslint-disable-next-line no-alert
      alert("Could not retry payment. Please try again from your orders.");
    };
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <XCircle className="mx-auto size-12 text-danger" aria-hidden="true" />
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight">Payment failed</h1>
        <p className="mt-3 text-text-muted">We could not complete your payment. You can retry or switch to cash on delivery from your orders.</p>
        {orderId ? <p className="mt-2 text-sm text-text-muted">Order: #{orderId}</p> : null}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {orderId ? <Button onClick={retry}>Retry payment</Button> : null}
          <Button variant="secondary" onClick={() => router.push("/account")}>View orders</Button>
        </div>
      </div>
    );
  }

  // cancel
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <XCircle className="mx-auto size-12 text-warning" aria-hidden="true" />
      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight">Payment cancelled</h1>
      <p className="mt-3 text-text-muted">You cancelled the payment. Your order is still saved and you can retry anytime.</p>
      {orderId ? <p className="mt-2 text-sm text-text-muted">Order: #{orderId}</p> : null}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {orderId ? (
          <Button
            onClick={async () => {
              try {
                const res = await apiFetch<Record<string, unknown>>(`/payments/retry/${orderId}`, { method: "POST" });
                const url = (res.gatewayUrl ?? res.url ?? res.gateway_url) as string | undefined;
                if (url) window.location.assign(url);
              } catch {
                // eslint-disable-next-line no-alert
                alert("Could not retry payment. Please try again from your orders.");
              }
            }}
          >
            Retry payment
          </Button>
        ) : null}
        <Button variant="secondary" onClick={() => router.push("/products")}>Continue shopping</Button>
      </div>
    </div>
  );
}
