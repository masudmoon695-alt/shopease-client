import { Suspense } from "react";
import { ProductListing } from "@/components/store/products/ProductListing";
import type { ProductFilters } from "@/components/store/products/ProductListing";

export const metadata = {
  title: "Search | ShopEase",
  description: "Search genuine PC components and laptops at ShopEase.",
};

type SearchPageProps = {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function ProductListingSection({ initial }: { initial: ProductFilters }) {
  return <ProductListing initial={initial} />;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = (await searchParams) ?? {};
  const first = (key: string): string | undefined => {
    const value = params[key];
    const single = Array.isArray(value) ? value[0] : value;
    return single ?? undefined;
  };

  const initial: ProductFilters = {
    q: first("q"),
    sort: first("sort") ?? "relevance",
    layout: first("layout") === "list" ? "list" : "grid",
  };

  return (
    <Suspense fallback={null}>
      <ProductListingSection initial={initial} />
    </Suspense>
  );
}
