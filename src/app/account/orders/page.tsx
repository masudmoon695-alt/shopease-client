import type { Metadata } from "next";
import { OrdersView } from "@/components/store/account/OrdersView";

export const metadata: Metadata = { title: "Orders | ShopEase" };

export default function OrdersPage() {
  return <OrdersView />;
}
