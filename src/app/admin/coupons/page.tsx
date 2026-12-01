import type { Metadata } from "next";
import { AdminCouponsView } from "@/components/store/admin/AdminMiscViews";
export const metadata: Metadata = { title: "Coupons | Admin" };
export default function AdminCouponsPage() { return <AdminCouponsView />; }
