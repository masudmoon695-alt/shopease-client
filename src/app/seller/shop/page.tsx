import type { Metadata } from "next";
import { SellerShopView } from "@/components/store/seller/SellerMiscViews";

export const metadata: Metadata = { title: "Shop profile | Seller" };

export default function SellerShopPage() {
  return <SellerShopView />;
}
