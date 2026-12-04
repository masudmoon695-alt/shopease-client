"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronRight, LayoutGrid, List, Package, SlidersHorizontal, Star, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getAllProducts, getCategories, getProductFilters } from "@/lib/api/products";
import type { Category, Product } from "@/lib/api/types";
import {
  formatBDT,
  getProductPrice,
  getProductRating,
  getProductStock,
  toNumber,
} from "@/lib/formatters";
import { ProductCard, ProductCardSkeleton } from "@/components/store/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";

export interface ProductFilters {
  q?: string;
  category?: string;
  min?: number;
  max?: number;
  brand?: string;
  rating?: number;
  inStock?: boolean;
  discountOnly?: boolean;
  sort?: string;
  layout?: "grid" | "list";
}

const SORT_KEYS = ["relevance", "newest", "price-asc", "price-desc", "top-rated", "best-selling", "discount"] as const;
const PAGE_SIZE = 12;

function toIntParam(value: string | null | undefined): number | undefined {
  if (!value) return undefined;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : undefined;
}

function toBoolParam(value: string | null | undefined): boolean {
  return value === "true";
}

const SORT_LABELS: Record<string, string> = {
  relevance: "Relevance",
  newest: "Newest",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  "top-rated": "Top rated",
  "best-selling": "Best selling",
  discount: "Biggest discount",
};

interface FiltersPanelProps {
  sort: string;
  onSortChange: (value: string) => void;
  category: string | undefined;
  onCategoryChange: (value: string | null) => void;
  categories: Category[];
  lockedCategory?: string;
  brands: Array<{ brand: string; count: number }>;
  selectedBrands: string[];
  onToggleBrand: (brand: string) => void;
  min: number | undefined;
  max: number | undefined;
  onMinChange: (value: string) => void;
  onMaxChange: (value: string) => void;
  rating: number | undefined;
  onRatingChange: (value: string | null) => void;
  inStock: boolean;
  onInStockChange: (checked: boolean) => void;
  discountOnly: boolean;
  onDiscountOnlyChange: (checked: boolean) => void;
  onClose?: () => void;
}

function FiltersPanel({
  sort,
  onSortChange,
  category,
  onCategoryChange,
  categories,
  lockedCategory,
  brands,
  selectedBrands,
  onToggleBrand,
  min,
  max,
  onMinChange,
  onMaxChange,
  rating,
  onRatingChange,
  inStock,
  onInStockChange,
  discountOnly,
  onDiscountOnlyChange,
  onClose,
}: FiltersPanelProps) {
  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="f-sort" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-text-muted">
          Sort by
        </label>
        <select
          id="f-sort"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground"
        >
          {SORT_KEYS.map((key) => (
            <option key={key} value={key}>
              {SORT_LABELS[key] ?? key}
            </option>
          ))}
        </select>
      </div>

      {!lockedCategory ? (
        <div>
          <label htmlFor="f-category" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-text-muted">
            Category
          </label>
          <select
            id="f-category"
            value={category ?? ""}
            onChange={(e) => onCategoryChange(e.target.value || null)}
            className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground"
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      ) : null}

      <div>
        <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-text-muted">Price range (BDT)</p>
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label htmlFor="f-min" className="sr-only">Min price</label>
            <Input
              id="f-min"
              type="number"
              inputMode="numeric"
              value={min ?? ""}
              onChange={(e) => onMinChange(e.target.value)}
              placeholder="Min ৳"
            />
          </div>
          <div>
            <label htmlFor="f-max" className="sr-only">Max price</label>
            <Input
              id="f-max"
              type="number"
              inputMode="numeric"
              value={max ?? ""}
              onChange={(e) => onMaxChange(e.target.value)}
              placeholder="Max ৳"
            />
          </div>
        </div>
      </div>

      {brands.length > 0 ? (
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-text-muted">Brands</p>
          <div className="max-h-44 space-y-1.5 overflow-y-auto pr-1">
            {brands.slice(0, 16).map((b) => {
              const checked = selectedBrands.includes(b.brand);
              return (
                <label
                  key={b.brand}
                  className="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-1 text-sm hover:bg-surface-2"
                >
                  <span className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleBrand(b.brand)}
                      className="size-4 rounded border-border accent-primary"
                    />
                    <span className="truncate">{b.brand}</span>
                  </span>
                  <span className="text-xs text-text-muted">{b.count}</span>
                </label>
              );
            })}
          </div>
        </div>
      ) : null}

      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-text-muted">Minimum rating</p>
        <div className="flex flex-wrap gap-1.5">
          {[4, 3].map((r) => {
            const active = rating === r;
            return (
              <button
                key={r}
                type="button"
                onClick={() => onRatingChange(active ? null : String(r))}
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? "border-primary bg-primary-soft text-primary"
                    : "border-border bg-background text-text-muted hover:text-foreground"
                }`}
              >
                <Star className="size-3.5 fill-warning text-warning" /> {r}+ stars
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2 border-t border-border pt-4">
        <label className="flex cursor-pointer items-center gap-2.5 text-sm">
          <input
            id="f-instock"
            type="checkbox"
            checked={inStock}
            onChange={(e) => onInStockChange(e.target.checked)}
            className="size-4 rounded border-border accent-primary"
          />
          <span>In stock only</span>
        </label>
        <label className="flex cursor-pointer items-center gap-2.5 text-sm">
          <input
            id="f-discount"
            type="checkbox"
            checked={discountOnly}
            onChange={(e) => onDiscountOnlyChange(e.target.checked)}
            className="size-4 rounded border-border accent-primary"
          />
          <span>On discount only</span>
        </label>
      </div>

      {onClose ? (
        <Button className="w-full" onClick={onClose}>
          Show results
        </Button>
      ) : null}
    </div>
  );
}

function FilterChip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground">
      {label}
      <button
        type="button"
        onClick={onClear}
        aria-label={`Remove filter ${label}`}
        className="text-text-muted transition-colors hover:text-danger"
      >
        <X className="size-3" />
      </button>
    </span>
  );
}

interface ProductListingProps {
  initial?: ProductFilters;
  initialProducts?: Product[];
  initialCategories?: Category[];
  lockedCategorySlug?: string;
  pageTitle?: string;
  pageDescription?: string;
}

export function ProductListing({
  initial,
  initialProducts,
  initialCategories,
  lockedCategorySlug,
  pageTitle,
  pageDescription,
}: ProductListingProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const rawSort = searchParams.get("sort") ?? initial?.sort ?? "relevance";
  const sort = rawSort === "rating" ? "top-rated" : (SORT_KEYS as readonly string[]).includes(rawSort) ? rawSort : "relevance";
  const q = searchParams.get("q") ?? initial?.q;
  const category = lockedCategorySlug ?? searchParams.get("category") ?? initial?.category;
  const min = toIntParam(searchParams.get("min")) ?? initial?.min;
  const max = toIntParam(searchParams.get("max")) ?? initial?.max;
  const brandParam = searchParams.get("brand") ?? initial?.brand ?? "";
  const selectedBrands = useMemo(
    () => brandParam.split(",").map((b) => b.trim()).filter(Boolean),
    [brandParam],
  );
  const rating = toIntParam(searchParams.get("rating")) ?? initial?.rating;
  const inStock = toBoolParam(searchParams.get("inStock")) || initial?.inStock === true;
  const discountOnly = toBoolParam(searchParams.get("discountOnly")) || initial?.discountOnly === true || sort === "discount";
  const layout = searchParams.get("layout") === "list" || initial?.layout === "list" ? "list" : "grid";
  const page = Math.max(1, toIntParam(searchParams.get("page")) ?? 1);

  const {
    data: products,
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["products", "catalogue", lockedCategorySlug ?? "all"],
    queryFn: async () => {
      // Load up to 250 items cleanly across pages (backend limit max = 100)
      const first = await getAllProducts(100);
      if (first.length < 100) return first;
      const page2 = await import("@/lib/api/products").then((m) => m.getProducts({ limit: 100, page: 2 }));
      const page3 = await import("@/lib/api/products").then((m) => m.getProducts({ limit: 100, page: 3 }));
      const combined = [...first, ...page2.data, ...page3.data];
      const map = new Map<string, Product>();
      for (const p of combined) map.set(p.id, p);
      return Array.from(map.values());
    },
    initialData: initialProducts && initialProducts.length > 0 ? initialProducts : undefined,
    staleTime: 60 * 1000,
  });

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
    initialData: initialCategories && initialCategories.length > 0 ? initialCategories : undefined,
    staleTime: 5 * 60 * 1000,
  });

  const { data: filtersMeta } = useQuery({
    queryKey: ["products", "filters"],
    queryFn: getProductFilters,
    staleTime: 5 * 60 * 1000,
  });

  const brandOptions = useMemo(() => {
    if (filtersMeta?.brands && filtersMeta.brands.length > 0) {
      return filtersMeta.brands;
    }
    const counts = new Map<string, number>();
    for (const p of products ?? []) {
      if (p.brand) counts.set(p.brand, (counts.get(p.brand) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([brand, count]) => ({ brand, count }))
      .sort((a, b) => b.count - a.count);
  }, [filtersMeta, products]);

  const filtered = useMemo(() => {
    let result = products ?? [];
    const query = (q ?? "").trim().toLowerCase();
    if (query) {
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          (p.brand ?? "").toLowerCase().includes(query) ||
          (p.category_name ?? "").toLowerCase().includes(query) ||
          (p.slug ?? "").toLowerCase().includes(query),
      );
    }
    if (category) {
      const catObj = (categories ?? []).find((c) => c.slug === category || c.id === category);
      result = result.filter(
        (p) =>
          p.category_slug === category ||
          p.category_id === category ||
          (catObj ? p.category_id === catObj.id : false),
      );
    }
    if (min !== undefined) {
      result = result.filter((p) => getProductPrice(p).currentPrice >= min);
    }
    if (max !== undefined) {
      result = result.filter((p) => getProductPrice(p).currentPrice <= max);
    }
    if (selectedBrands.length > 0) {
      const lowerSet = new Set(selectedBrands.map((b) => b.toLowerCase()));
      result = result.filter((p) => p.brand && lowerSet.has(p.brand.toLowerCase()));
    }
    if (rating) {
      result = result.filter((p) => getProductRating(p).rating >= rating);
    }
    if (inStock) {
      result = result.filter((p) => getProductStock(p) > 0);
    }
    if (discountOnly) {
      result = result.filter((p) => getProductPrice(p).hasDiscount);
    }

    const sorted = [...result];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => getProductPrice(a).currentPrice - getProductPrice(b).currentPrice);
        break;
      case "price-desc":
        sorted.sort((a, b) => getProductPrice(b).currentPrice - getProductPrice(a).currentPrice);
        break;
      case "newest":
        sorted.sort((a, b) => new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime());
        break;
      case "top-rated":
        sorted.sort((a, b) => getProductRating(b).rating - getProductRating(a).rating);
        break;
      case "best-selling":
        sorted.sort((a, b) => toNumber(b.sold_count, 0) - toNumber(a.sold_count, 0));
        break;
      case "discount":
        sorted.sort((a, b) => getProductPrice(b).discountPercent - getProductPrice(a).discountPercent);
        break;
    }
    return sorted;
  }, [products, categories, q, category, min, max, selectedBrands, rating, inStock, discountOnly, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const paged = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const hasActiveFilters = Boolean(
    q || (!lockedCategorySlug && category) || min !== undefined || max !== undefined || selectedBrands.length > 0 || rating || inStock || discountOnly,
  );

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams.toString());
    if (value === null || value === "") next.delete(key);
    else next.set(key, value);
    if (key !== "page" && key !== "layout") next.delete("page");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const toggleBrand = (brandName: string) => {
    const nextBrands = selectedBrands.includes(brandName)
      ? selectedBrands.filter((b) => b !== brandName)
      : [...selectedBrands, brandName];
    setParam("brand", nextBrands.length > 0 ? nextBrands.join(",") : null);
  };

  const clearAll = () => {
    router.replace(pathname, { scroll: false });
  };

  const activeCategoryName = (categories ?? []).find((c) => c.slug === category || c.id === category)?.name;
  const heading = pageTitle ?? (q ? `Results for “${q}”` : activeCategoryName ?? "All Products");
  const gridClass = layout === "list" ? "grid gap-4" : "grid gap-4 sm:grid-cols-2 xl:grid-cols-3";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-text-muted">
        <Link href="/" className="hover:text-primary">Home</Link>
        <ChevronRight className="size-3.5" />
        <Link href="/products" className="hover:text-primary">Products</Link>
        {activeCategoryName ? (
          <>
            <ChevronRight className="size-3.5" />
            <span className="font-semibold text-foreground">{activeCategoryName}</span>
          </>
        ) : null}
      </nav>

      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground">{heading}</h1>
          {pageDescription ? (
            <p className="mt-1 max-w-2xl text-sm text-text-muted">{pageDescription}</p>
          ) : null}
          {!isPending ? (
            <p className="mt-1.5 text-xs font-medium text-text-muted">
              Showing {paged.length} of {filtered.length} {filtered.length === 1 ? "product" : "products"}
            </p>
          ) : null}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="lg:hidden"
            onClick={() => setMobileFiltersOpen(true)}
            aria-label="Open filters"
          >
            <SlidersHorizontal className="size-4" /> Filters
          </Button>
          <div className="flex rounded-xl border border-border bg-surface p-1">
            <button
              type="button"
              onClick={() => setParam("layout", null)}
              aria-label="Grid view"
              className={`rounded-lg p-1.5 transition-colors ${layout === "grid" ? "bg-primary-soft text-primary" : "text-text-muted hover:text-foreground"}`}
            >
              <LayoutGrid className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => setParam("layout", "list")}
              aria-label="List view"
              className={`rounded-lg p-1.5 transition-colors ${layout === "list" ? "bg-primary-soft text-primary" : "text-text-muted hover:text-foreground"}`}
            >
              <List className="size-4" />
            </button>
          </div>
        </div>
      </div>

      {hasActiveFilters ? (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {q ? <FilterChip label={`Search: ${q}`} onClear={() => setParam("q", null)} /> : null}
          {!lockedCategorySlug && category ? (
            <FilterChip label={activeCategoryName ?? category} onClear={() => setParam("category", null)} />
          ) : null}
          {min !== undefined ? <FilterChip label={`Min ${formatBDT(min)}`} onClear={() => setParam("min", null)} /> : null}
          {max !== undefined ? <FilterChip label={`Max ${formatBDT(max)}`} onClear={() => setParam("max", null)} /> : null}
          {selectedBrands.map((b) => (
            <FilterChip key={b} label={b} onClear={() => toggleBrand(b)} />
          ))}
          {rating ? <FilterChip label={`${rating}+ stars`} onClear={() => setParam("rating", null)} /> : null}
          {inStock ? <FilterChip label="In stock" onClear={() => setParam("inStock", null)} /> : null}
          {discountOnly ? <FilterChip label="On discount" onClear={() => setParam("discountOnly", null)} /> : null}
          <button
            type="button"
            onClick={clearAll}
            className="text-xs font-semibold text-primary underline-offset-4 hover:underline"
          >
            Clear all
          </button>
        </div>
      ) : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-[270px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-2xl border border-border bg-surface p-5 shadow-card">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-base font-bold">Filters</h2>
              {hasActiveFilters ? (
                <button type="button" onClick={clearAll} className="text-xs font-semibold text-primary hover:underline">
                  Reset
                </button>
              ) : null}
            </div>
            <FiltersPanel
              sort={sort}
              onSortChange={(value) => setParam("sort", value)}
              category={category}
              onCategoryChange={(value) => setParam("category", value)}
              categories={categories ?? []}
              lockedCategory={lockedCategorySlug}
              brands={brandOptions}
              selectedBrands={selectedBrands}
              onToggleBrand={toggleBrand}
              min={min}
              max={max}
              onMinChange={(value) => setParam("min", value ? String(value) : null)}
              onMaxChange={(value) => setParam("max", value ? String(value) : null)}
              rating={rating}
              onRatingChange={(value) => setParam("rating", value)}
              inStock={inStock}
              onInStockChange={(checked) => setParam("inStock", checked ? "true" : null)}
              discountOnly={discountOnly}
              onDiscountOnlyChange={(checked) => setParam("discountOnly", checked ? "true" : null)}
            />
          </div>
        </aside>

        <div>
          {isError && (!products || products.length === 0) ? (
            <ErrorState
              title="Could not load products"
              description="Please check your connection and try again."
              onRetry={() => void refetch()}
            />
          ) : isPending ? (
            <div className={gridClass}>
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductCardSkeleton key={i} layout={layout} />
              ))}
            </div>
          ) : paged.length === 0 ? (
            <EmptyState
              icon={Package}
              title="No products found"
              description="Try adjusting your filters or search keywords."
              action={hasActiveFilters ? <Button onClick={clearAll}>Clear filters</Button> : undefined}
            />
          ) : (
            <div className={gridClass}>
              {paged.map((p) => (
                <ProductCard key={p.id} product={p} layout={layout} />
              ))}
            </div>
          )}

          {paged.length > 0 && pageCount > 1 ? (
            <div className="mt-10 flex items-center justify-between rounded-2xl border border-border bg-surface px-4 py-3">
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage <= 1}
                onClick={() => setParam("page", String(currentPage - 1))}
              >
                Previous
              </Button>
              <p className="text-sm font-medium text-text-muted">
                Page <span className="font-bold text-foreground">{currentPage}</span> of {pageCount}
              </p>
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage >= pageCount}
                onClick={() => setParam("page", String(currentPage + 1))}
              >
                Next
              </Button>
            </div>
          ) : null}
        </div>
      </div>

      {mobileFiltersOpen ? (
        <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="absolute inset-0 bg-black/55 backdrop-blur-xs" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col bg-surface p-5 shadow-2xl">
            <div className="mb-5 flex items-center justify-between border-b border-border pb-3">
              <h2 className="font-display text-lg font-bold">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="rounded-full p-2 transition-colors hover:bg-surface-2"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto pr-1">
              <FiltersPanel
                sort={sort}
                onSortChange={(value) => setParam("sort", value)}
                category={category}
                onCategoryChange={(value) => setParam("category", value)}
                categories={categories ?? []}
                lockedCategory={lockedCategorySlug}
                brands={brandOptions}
                selectedBrands={selectedBrands}
                onToggleBrand={toggleBrand}
                min={min}
                max={max}
                onMinChange={(value) => setParam("min", value ? String(value) : null)}
                onMaxChange={(value) => setParam("max", value ? String(value) : null)}
                rating={rating}
                onRatingChange={(value) => setParam("rating", value)}
                inStock={inStock}
                onInStockChange={(checked) => setParam("inStock", checked ? "true" : null)}
                discountOnly={discountOnly}
                onDiscountOnlyChange={(checked) => setParam("discountOnly", checked ? "true" : null)}
                onClose={() => setMobileFiltersOpen(false)}
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
