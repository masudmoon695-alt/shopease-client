import type { Metadata } from "next";
import { OrderDetailView } from "@/components/store/account/OrderDetailView";

type PageProps = {
  params?: Promise<{ id?: string }>;
};

export const metadata: Metadata = { title: "Order detail | ShopEase" };

export default async function OrderDetailPage({ params }: PageProps) {
  const { id } = (await params) ?? {};
  if (!id) return null;
  return <OrderDetailView id={id} />;
}
