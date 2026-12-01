import type { Metadata } from "next";
import { AddressesView } from "@/components/store/account/AddressesView";

export const metadata: Metadata = { title: "Addresses | ShopEase" };

export default function AddressesPage() {
  return <AddressesView />;
}
