import { Suspense } from "react";
import { getAllProducts, getCategories } from "@/lib/api/products";
import { ProductListing } from "@/components/store/products/ProductListing";
import type { ProductFilters } from "@/components/store/products/ProductListing";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Search | ShopEase",
  description: "Search genuine PC components and laptops at ShopEase.",
};

type SearchPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = (await searchParams) ?? {};
  const first = (key: string): string | undefined => {
    const value = params[key];
    const single = Array.isArray(value) ? value[0] : value;
    return single ?? undefined;
  };

  const initial: ProductFilters = {
    q: first("q"),
    category: first("category"),
    sort: first("sort") ?? "relevance",
    layout: first("layout") === "list" ? "list" : "grid",
  };

  const [productsRes, categoriesRes] = await Promise.allSettled([
    getAllProducts(100),
    getCategories(),
  ]);

  const initialProducts = productsRes.status === "fulfilled" ? productsRes.value : [];
  const initialCategories = categoriesRes.status === "fulfilled" ? categoriesRes.value : [];

  return (
    <Suspense fallback={null}>
      <ProductListing
        initial={initial}
        initialProducts={initialProducts}
        initialCategories={initialCategories}
      />
    </Suspense>
  );
}
