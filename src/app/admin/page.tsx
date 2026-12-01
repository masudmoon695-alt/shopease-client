import type { Metadata } from "next";
import { AdminOverview } from "@/components/store/admin/AdminMiscViews";

export const metadata: Metadata = { title: "Admin dashboard" };

export default function AdminPage() {
  return <AdminOverview />;
}
