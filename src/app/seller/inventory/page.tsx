import type { Metadata } from "next";
import { SellerInventoryView } from "@/components/store/seller/SellerMiscViews";

export const metadata: Metadata = { title: "Inventory | Seller" };

export default function SellerInventoryPage() {
  return <SellerInventoryView />;
}
