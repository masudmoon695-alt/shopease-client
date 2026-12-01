"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { LayoutGrid, List, Package, SlidersHorizontal, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiFetch } from "@/lib/api/client";
import type { Category, Product } from "@/lib/api/types";
import { ProductCard } from "@/components/store/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/ui/empty-state";
import { Skeleton } from "@/components/ui/skeleton";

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

const SORT_KEYS = ["relevance", "newest", "price-asc", "price-desc", "rating", "best-selling"];
const EMPTY_PRODUCTS: Product[] = [];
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
  rating: "Top rated",
  "best-selling": "Best selling",
};

interface FiltersPanelProps {
  sort: string;
  onSortChange: (value: string) => void;
  category: string | undefined;
  onCategoryChange: (value: string | null) => void;
  categories: Category[];
  min: number | undefined;
  max: number | undefined;
  onMinChange: (value: string) => void;
  onMaxChange: (value: string) => void;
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
  min,
  max,
  onMinChange,
  onMaxChange,
  inStock,
  onInStockChange,
  discountOnly,
  onDiscountOnlyChange,
  onClose,
}: FiltersPanelProps) {
  return (
    <div className="space-y-5">
      <div>
        <label htmlFor="f-sort" className="mb-1.5 block text-sm font-medium">Sort by</label>
        <select id="f-sort" value={sort} onChange={(e) => onSortChange(e.target.value)} className="h-11 w-full rounded-xl border border-border bg-surface px-3">
          {SORT_KEYS.map((key) => (
            <option key={key} value={key}>
              {SORT_LABELS[key] ?? key}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="f-category" className="mb-1.5 block text-sm font-medium">Category</label>
        <select id="f-category" value={category ?? ""} onChange={(e) => onCategoryChange(e.target.value || null)} className="h-11 w-full rounded-xl border border-border bg-surface px-3">
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="f-min" className="mb-1.5 block text-sm font-medium">Min price</label>
          <Input id="f-min" type="number" inputMode="numeric" value={min ?? ""} onChange={(e) => onMinChange(e.target.value)} placeholder="0" />
        </div>
        <div>
          <label htmlFor="f-max" className="mb-1.5 block text-sm font-medium">Max price</label>
          <Input id="f-max" type="number" inputMode="numeric" value={max ?? ""} onChange={(e) => onMaxChange(e.target.value)} placeholder="500000" />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <input id="f-instock" type="checkbox" checked={inStock} onChange={(e) => onInStockChange(e.target.checked)} className="size-4 rounded border-border" />
        <label htmlFor="f-instock" className="text-sm">In stock only</label>
      </div>
      <div className="flex items-center gap-2">
        <input id="f-discount" type="checkbox" checked={discountOnly} onChange={(e) => onDiscountOnlyChange(e.target.checked)} className="size-4 rounded border-border" />
        <label htmlFor="f-discount" className="text-sm">On discount</label>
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
      <button type="button" onClick={onClear} aria-label={`Remove filter ${label}`} className="text-text-muted transition-colors hover:text-danger">
        <X className="size-3" />
      </button>
    </span>
  );
}

export function ProductListing({ initial }: { initial?: ProductFilters }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const sort = (SORT_KEYS as readonly string[]).includes(searchParams.get("sort") ?? "") ? (searchParams.get("sort") as string) : (initial?.sort ?? "relevance");
  const q = searchParams.get("q") ?? initial?.q;
  const category = searchParams.get("category") ?? initial?.category;
  const min = toIntParam(searchParams.get("min")) ?? initial?.min;
  const max = toIntParam(searchParams.get("max")) ?? initial?.max;
  const brand = searchParams.get("brand") ?? initial?.brand ?? undefined;
  const rating = toIntParam(searchParams.get("rating")) ?? initial?.rating;
  const inStock = toBoolParam(searchParams.get("inStock")) || initial?.inStock === true;
  const discountOnly = toBoolParam(searchParams.get("discountOnly")) || initial?.discountOnly === true;
  const layout = searchParams.get("layout") === "list" || initial?.layout === "list" ? "list" : "grid";
  const page = Math.max(1, toIntParam(searchParams.get("page")) ?? 1);

  const { data: products, isPending } = useQuery({
    queryKey: ["products", "list"],
    queryFn: () => apiFetch<Product[]>("/products"),
  });

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: () => apiFetch<Category[]>("/categories"),
  });

  const filtered = useMemo(() => {
    const list = products ?? EMPTY_PRODUCTS;
    let result = list;
    const query = (q ?? "").trim().toLowerCase();
    if (query) {
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          (p.brand ?? "").toLowerCase().includes(query) ||
          (p.slug ?? "").toLowerCase().includes(query),
      );
    }
    if (category) result = result.filter((p) => p.category_id === category);
    if (min !== undefined) result = result.filter((p) => (p.discount_price ?? p.price ?? 0) >= min);
    if (max !== undefined) result = result.filter((p) => (p.discount_price ?? p.price ?? 0) <= max);
    if (brand) result = result.filter((p) => p.brand === brand);
    if (rating) result = result.filter((p) => (p.rating ?? 0) >= rating);
    if (inStock) result = result.filter((p) => (p.stock ?? 0) > 0);
    if (discountOnly) result = result.filter((p) => (p.discount_price ?? 0) > 0 && (p.discount_price ?? 0) < (p.price ?? 0));
    const sorted = [...result];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => (a.discount_price ?? a.price ?? 0) - (b.discount_price ?? b.price ?? 0));
        break;
      case "price-desc":
        sorted.sort((a, b) => (b.discount_price ?? b.price ?? 0) - (a.discount_price ?? a.price ?? 0));
        break;
      case "newest":
        sorted.sort((a, b) => new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime());
        break;
      case "rating":
        sorted.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
        break;
      case "best-selling":
        sorted.sort((a, b) => (b.sold_count ?? 0) - (a.sold_count ?? 0));
        break;
    }
    return sorted;
  }, [products, q, category, min, max, brand, rating, inStock, discountOnly, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const paged = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const hasActiveFilters = Boolean(q || category || min !== undefined || max !== undefined || brand || rating || inStock || discountOnly);

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams.toString());
    if (value === null || value === "") next.delete(key);
    else next.set(key, value);
    if (key !== "page" && key !== "layout") next.delete("page");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const clearAll = () => {
    setParam("q", null);
    setParam("category", null);
    setParam("min", null);
    setParam("max", null);
    setParam("brand", null);
    setParam("rating", null);
    setParam("inStock", null);
    setParam("discountOnly", null);
    setParam("sort", null);
  };

  const heading = q ? `Results for “${q}”` : "Products";

  const gridClass = layout === "list" ? "grid gap-4" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">{heading}</h1>
          {!isPending ? (
            <p className="mt-1 text-sm text-text-muted">
              {q
                ? `${filtered.length} ${filtered.length === 1 ? "result" : "results"} for “${q}”`
                : `${filtered.length} ${filtered.length === 1 ? "product" : "products"}`}
            </p>
          ) : null}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="lg:hidden" onClick={() => setMobileFiltersOpen(true)} aria-label="Open filters">
            <SlidersHorizontal className="size-4" />
          </Button>
          <Button
            variant={layout === "grid" ? "default" : "outline"}
            size="icon"
            onClick={() => setParam("layout", layout === "grid" ? null : "list")}
            aria-label="Toggle list view"
          >
            {layout === "grid" ? <LayoutGrid className="size-4" /> : <List className="size-4" />}
          </Button>
        </div>
      </div>

      {hasActiveFilters ? (
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {q ? <FilterChip label={`Search: ${q}`} onClear={() => setParam("q", null)} /> : null}
          {category ? <FilterChip label="Category" onClear={() => setParam("category", null)} /> : null}
          {min !== undefined ? <FilterChip label={`Min ৳ ${min.toLocaleString()}`} onClear={() => setParam("min", null)} /> : null}
          {max !== undefined ? <FilterChip label={`Max ৳ ${max.toLocaleString()}`} onClear={() => setParam("max", null)} /> : null}
          {brand ? <FilterChip label={brand} onClear={() => setParam("brand", null)} /> : null}
          {rating ? <FilterChip label={`Rated ${rating}+`} onClear={() => setParam("rating", null)} /> : null}
          {inStock ? <FilterChip label="In stock" onClear={() => setParam("inStock", null)} /> : null}
          {discountOnly ? <FilterChip label="On discount" onClear={() => setParam("discountOnly", null)} /> : null}
          <button type="button" onClick={clearAll} className="text-sm font-medium text-primary underline-offset-4 hover:underline">
            Clear all
          </button>
        </div>
      ) : null}

      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="rounded-2xl border border-border bg-surface p-5">
            <h2 className="font-display text-lg font-semibold">Filters</h2>
            <div className="mt-5">
              <FiltersPanel
                sort={sort}
                onSortChange={(value) => setParam("sort", value)}
                category={category}
                onCategoryChange={(value) => setParam("category", value)}
                categories={categories ?? []}
                min={min}
                max={max}
                onMinChange={(value) => setParam("min", value ? String(value) : null)}
                onMaxChange={(value) => setParam("max", value ? String(value) : null)}
                inStock={inStock}
                onInStockChange={(checked) => setParam("inStock", checked ? "true" : null)}
                discountOnly={discountOnly}
                onDiscountOnlyChange={(checked) => setParam("discountOnly", checked ? "true" : null)}
              />
            </div>
          </div>
        </aside>

        <div>
          {isPending ? (
            <div className={gridClass}>
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="space-y-3 rounded-2xl border border-border bg-surface p-4">
                  <Skeleton className="aspect-square w-full rounded-xl" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-6 w-1/3" />
                </div>
              ))}
            </div>
          ) : paged.length === 0 ? (
            <EmptyState icon={Package} title="No products found" description="Try adjusting your filters or search keywords." />
          ) : (
            <div className={gridClass}>
              {paged.map((p) => (
                <ProductCard key={p.id} product={p} layout={layout} />
              ))}
            </div>
          )}
        </div>
      </div>

      {paged.length > 0 && pageCount > 1 ? (
        <div className="mt-8 flex items-center justify-between">
          <Button variant="outline" size="sm" disabled={currentPage <= 1} onClick={() => setParam("page", String(currentPage - 1))}>
            Previous
          </Button>
          <p className="text-sm text-text-muted">
            Page {currentPage} of {pageCount}
          </p>
          <Button variant="outline" size="sm" disabled={currentPage >= pageCount} onClick={() => setParam("page", String(currentPage + 1))}>
            Next
          </Button>
        </div>
      ) : null}

      {mobileFiltersOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-foreground/50 backdrop-blur-[2px]" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col bg-background p-5 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">Filters</h2>
              <button type="button" onClick={() => setMobileFiltersOpen(false)} aria-label="Close filters" className="rounded-full p-2 transition-colors hover:bg-surface-2">
                <X className="size-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <FiltersPanel
                sort={sort}
                onSortChange={(value) => setParam("sort", value)}
                category={category}
                onCategoryChange={(value) => setParam("category", value)}
                categories={categories ?? []}
                min={min}
                max={max}
                onMinChange={(value) => setParam("min", value ? String(value) : null)}
                onMaxChange={(value) => setParam("max", value ? String(value) : null)}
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
