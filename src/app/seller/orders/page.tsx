import type { Metadata } from "next";
import { SellerOrdersView } from "@/components/store/seller/SellerMiscViews";

export const metadata: Metadata = { title: "Orders | Seller" };

export default function SellerOrdersPage() {
  return <SellerOrdersView />;
}
