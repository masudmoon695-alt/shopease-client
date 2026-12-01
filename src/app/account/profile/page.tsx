import type { Metadata } from "next";
import { ProfileView } from "@/components/store/account/ProfileView";

export const metadata: Metadata = { title: "Profile | ShopEase" };

export default function ProfilePage() {
  return <ProfileView />;
}
