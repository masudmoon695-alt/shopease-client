import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getShopBySlug } from "@/lib/api/shops";
import { ShopDetail } from "@/components/store/ShopDetail";

type ShopPageProps = {
  params?: Promise<{ slug?: string }>;
};

export async function generateMetadata({ params }: ShopPageProps): Promise<Metadata> {
  const { slug } = (await params) ?? {};
  if (!slug) return { title: "Shop | ShopEase" };
  try {
    const shop = await getShopBySlug(slug);
    return { title: `${shop.name ?? "Shop"} | ShopEase`, description: shop.description ?? undefined };
  } catch {
    return { title: "Shop | ShopEase" };
  }
}

export default async function ShopPage({ params }: ShopPageProps) {
  const { slug } = (await params) ?? {};
  const shop = slug ? await getShopBySlug(slug).catch(() => null) : null;
  if (!shop) notFound();
  return <ShopDetail shop={shop} />;
}
