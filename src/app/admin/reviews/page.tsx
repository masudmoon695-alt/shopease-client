import type { Metadata } from "next";
import { AdminReviewsView } from "@/components/store/admin/AdminMiscViews";
export const metadata: Metadata = { title: "Reviews | Admin" };
export default function AdminReviewsPage() { return <AdminReviewsView />; }
