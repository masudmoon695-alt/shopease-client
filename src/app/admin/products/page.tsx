import type { Metadata } from "next";
import { AdminProductsView } from "@/components/store/admin/AdminMiscViews";
export const metadata: Metadata = { title: "Products | Admin" };
export default function AdminProductsPage() { return <AdminProductsView />; }
