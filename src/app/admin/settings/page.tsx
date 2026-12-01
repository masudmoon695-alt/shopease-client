import type { Metadata } from "next";
import { AdminSettingsView } from "@/components/store/admin/AdminMiscViews";
export const metadata: Metadata = { title: "Settings | Admin" };
export default function AdminSettingsPage() { return <AdminSettingsView />; }
