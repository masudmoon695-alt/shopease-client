import type { Metadata } from "next";
import { SellerOverview } from "@/components/store/seller/SellerOverview";

export const metadata: Metadata = { title: "Seller dashboard | ShopEase" };

export default function SellerPage() {
  return <SellerOverview />;
}
