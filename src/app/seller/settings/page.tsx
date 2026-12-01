import type { Metadata } from "next";
import { SellerSettingsView } from "@/components/store/seller/SellerMiscViews";

export const metadata: Metadata = { title: "Settings | Seller" };

export default function SellerSettingsPage() {
  return <SellerSettingsView />;
}
