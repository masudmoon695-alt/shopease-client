import type { Metadata } from "next";
import { AdminInventoryView } from "@/components/store/admin/AdminMiscViews";
export const metadata: Metadata = { title: "Inventory | Admin" };
export default function AdminInventoryPage() { return <AdminInventoryView />; }
