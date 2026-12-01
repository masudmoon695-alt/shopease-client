import type { Metadata } from "next";
import { PaymentResult } from "@/components/store/PaymentResult";

export const metadata: Metadata = {
  title: "Payment failed | ShopEase",
};

type PageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function PaymentFailPage({ searchParams }: PageProps) {
  const params = (await searchParams) ?? {};
  const raw = params.orderId;
  const orderId = Array.isArray(raw) ? raw[0] : raw;
  return <PaymentResult mode="fail" orderId={orderId} />;
}
