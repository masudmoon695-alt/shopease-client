import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getShopBySlug } from "@/lib/api/shops";
import { normalizeShop } from "@/lib/formatters";
import { ShopDetail } from "@/components/store/ShopDetail";

export const dynamic = "force-dynamic";

type ShopPageProps = {
  params?: Promise<{ slug?: string }>;
};

export async function generateMetadata({ params }: ShopPageProps): Promise<Metadata> {
  const { slug } = (await params) ?? {};
  if (!slug) return { title: "Shop | ShopEase" };
  try {
    const raw = await getShopBySlug(slug);
    const shop = normalizeShop(raw);
    return { title: `${shop.name} | ShopEase`, description: shop.description ?? undefined };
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
