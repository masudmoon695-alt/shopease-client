import type { Metadata } from "next";
import { AdminSellersView } from "@/components/store/admin/AdminMiscViews";
export const metadata: Metadata = { title: "Sellers | Admin" };
export default function AdminSellersPage() { return <AdminSellersView />; }
