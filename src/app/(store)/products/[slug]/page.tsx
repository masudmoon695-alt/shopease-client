import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/api/products";
import { getProductImages, getProductPrice, getProductStock } from "@/lib/formatters";
import { ProductDetail } from "@/components/store/products/ProductDetail";

export const dynamic = "force-dynamic";

type ProductPageProps = {
  params?: Promise<{ slug?: string }>;
};

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = (await params) ?? {};
  if (!slug) {
    return { title: "Product | ShopEase" };
  }
  try {
    const product = await getProductBySlug(slug);
    const images = getProductImages(product);
    return {
      title: `${product.title} | ShopEase`,
      description: product.short_description ?? product.description ?? undefined,
      openGraph: {
        title: product.title,
        description: product.short_description ?? product.description ?? undefined,
        images: images[0] ? [{ url: images[0] }] : [],
      },
    };
  } catch {
    return { title: "Product | ShopEase" };
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = (await params) ?? {};
  const product = slug ? await getProductBySlug(slug).catch(() => null) : null;
  if (!product || !product.id) notFound();

  const { currentPrice } = getProductPrice(product);
  const stock = getProductStock(product);
  const images = getProductImages(product);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    image: images,
    description: product.short_description ?? product.description ?? undefined,
    sku: product.sku ?? product.slug ?? product.id,
    brand: product.brand ? { "@type": "Brand", name: product.brand } : undefined,
    offers: {
      "@type": "Offer",
      priceCurrency: "BDT",
      price: currentPrice,
      availability: stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/products/${product.slug ?? product.id}`,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductDetail product={product} />
    </>
  );
}
