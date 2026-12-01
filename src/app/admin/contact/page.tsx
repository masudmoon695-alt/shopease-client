import type { Metadata } from "next";
import { AdminContactView } from "@/components/store/admin/AdminMiscViews";
export const metadata: Metadata = { title: "Contact messages | Admin" };
export default function AdminContactPage() { return <AdminContactView />; }
