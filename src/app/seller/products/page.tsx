import type { Metadata } from "next";
import { SellerProductsView } from "@/components/store/seller/SellerProductsView";

export const metadata: Metadata = { title: "Products | Seller" };

export default function SellerProductsPage() {
  return <SellerProductsView />;
}
