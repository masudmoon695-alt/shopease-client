import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategories, getProducts } from "@/lib/api/products";
import { ProductListing } from "@/components/store/products/ProductListing";

export const dynamic = "force-dynamic";

type CategoryPageProps = {
  params?: Promise<{ slug?: string }>;
};

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = (await params) ?? {};
  if (!slug) return { title: "Category | ShopEase" };
  try {
    const categories = await getCategories();
    const cat = categories.find((c) => c.slug === slug);
    if (!cat) return { title: "Category | ShopEase" };
    return {
      title: `${cat.name} | ShopEase`,
      description: cat.description ?? `Shop genuine ${cat.name} at ShopEase Bangladesh.`,
    };
  } catch {
    return { title: "Category | ShopEase" };
  }
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = (await params) ?? {};
  if (!slug) notFound();

  const [categoriesRes, productsRes] = await Promise.allSettled([
    getCategories(),
    getProducts({ category: slug, limit: 100 }),
  ]);

  const categories = categoriesRes.status === "fulfilled" ? categoriesRes.value : [];
  const category = categories.find((c) => c.slug === slug);

  if (categories.length > 0 && !category) {
    notFound();
  }

  const initialProducts = productsRes.status === "fulfilled" ? productsRes.value.data : [];

  return (
    <Suspense fallback={null}>
      <ProductListing
        initial={{ category: slug }}
        initialProducts={initialProducts}
        initialCategories={categories}
        lockedCategorySlug={slug}
        pageTitle={category?.name ?? slug}
        pageDescription={category?.description ?? undefined}
      />
    </Suspense>
  );
}
