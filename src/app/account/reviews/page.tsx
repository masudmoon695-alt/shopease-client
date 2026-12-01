import type { Metadata } from "next";
import { ReviewsView } from "@/components/store/account/ReviewsView";

export const metadata: Metadata = { title: "Reviews | ShopEase" };

export default function ReviewsPage() {
  return <ReviewsView />;
}
