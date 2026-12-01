import type { Metadata } from "next";
import { WishlistView } from "@/components/store/account/WishlistView";

export const metadata: Metadata = { title: "Wishlist | ShopEase" };

export default function WishlistPage() {
  return <WishlistView />;
}
