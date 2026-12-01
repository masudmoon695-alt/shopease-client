import type { Metadata } from "next";
import { TrackOrderView } from "@/components/store/account/ReviewsView";

export const metadata: Metadata = { title: "Track order | ShopEase" };

export default function TrackOrderPage() {
  return <TrackOrderView />;
}
