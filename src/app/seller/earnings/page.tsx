import type { Metadata } from "next";
import { SellerEarningsView } from "@/components/store/seller/SellerMiscViews";

export const metadata: Metadata = { title: "Earnings | Seller" };

export default function SellerEarningsPage() {
  return <SellerEarningsView />;
}
