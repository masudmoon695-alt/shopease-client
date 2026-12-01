import type { Metadata } from "next";
import { AdminCategoriesView } from "@/components/store/admin/AdminMiscViews";
export const metadata: Metadata = { title: "Categories | Admin" };
export default function AdminCategoriesPage() { return <AdminCategoriesView />; }
