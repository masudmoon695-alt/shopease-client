import type { Metadata } from "next";
import { NotificationsView } from "@/components/store/account/ReviewsView";

export const metadata: Metadata = { title: "Notifications | ShopEase" };

export default function NotificationsPage() {
  return <NotificationsView />;
}
