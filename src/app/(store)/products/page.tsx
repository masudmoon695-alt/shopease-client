import { Suspense } from "react";
import { ProductListing } from "@/components/store/products/ProductListing";
import type { ProductFilters } from "@/components/store/products/ProductListing";

export const metadata = {
  title: "Products | ShopEase",
  description: "Browse ShopEase's genuine PC components and laptop catalogue with filters, sorting and search.",
};

type ProductsPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function ProductListingSection({ initial }: { initial: ProductFilters }) {
  return <ProductListing initial={initial} />;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = (await searchParams) ?? {};
  const first = (key: string): string | undefined => {
    const value = params[key];
    const single = Array.isArray(value) ? value[0] : value;
    return single ?? undefined;
  };

  const min = first("min");
  const max = first("max");
  const rating = first("rating");

  const initial: ProductFilters = {
    q: first("q"),
    category: first("category"),
    min: min ? Number(min) : undefined,
    max: max ? Number(max) : undefined,
    rating: rating ? Number(rating) : undefined,
    inStock: first("inStock") === "true",
    discountOnly: first("discountOnly") === "true",
    sort: first("sort") ?? "relevance",
    layout: first("layout") === "list" ? "list" : "grid",
  };

  return (
    <Suspense fallback={null}>
      <ProductListingSection initial={initial} />
    </Suspense>
  );
}
