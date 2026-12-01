import type { Metadata } from "next";
import { ProfileView } from "@/components/store/account/ProfileView";
export const metadata: Metadata = { title: "Profile | Admin" };
export default function AdminProfilePage() { return <ProfileView />; }
