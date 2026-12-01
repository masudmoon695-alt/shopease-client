import type { Metadata } from "next";
import { AdminOrdersView } from "@/components/store/admin/AdminMiscViews";
export const metadata: Metadata = { title: "Orders | Admin" };
export default function AdminOrdersPage() { return <AdminOrdersView />; }
