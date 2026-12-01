import type { Metadata } from "next";
import { AccountOverview } from "@/components/store/account/AccountOverview";

export const metadata: Metadata = { title: "My account | ShopEase" };

export default function AccountPage() {
  return <AccountOverview />;
}
