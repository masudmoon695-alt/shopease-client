import type { Metadata } from "next";
import { AdminCustomersView } from "@/components/store/admin/AdminMiscViews";
export const metadata: Metadata = { title: "Customers | Admin" };
export default function AdminCustomersPage() { return <AdminCustomersView />; }
