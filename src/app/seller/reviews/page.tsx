import type { Metadata } from "next";
import { SellerReviewsView } from "@/components/store/seller/SellerMiscViews";

export const metadata: Metadata = { title: "Reviews | Seller" };

export default function SellerReviewsPage() {
  return <SellerReviewsView />;
}
