"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Clock, Search } from "lucide-react";
import { apiFetch } from "@/lib/api/client";
import { getCategories } from "@/lib/api/products";
import { formatBDT, toNumber } from "@/lib/formatters";
import { ProductImage } from "@/components/shared/ProductImage";
import { cn } from "@/lib/utils";

const RECENT_KEY = "shopease-recent-searches";

interface Suggestion {
  id: string;
  slug?: string;
  title: string;
  price?: number;
  discountPrice?: number | null;
  image?: string;
  brand?: string;
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getSnapshot() {
  return window.localStorage.getItem(RECENT_KEY) ?? "[]";
}

function getServerSnapshot() {
  return "[]";
}

export function SearchBar({ className }: { className?: string }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [results, setResults] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [override, setOverride] = useState<string[] | null>(null);
  const recentRaw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const recent = override ?? (JSON.parse(recentRaw) as string[]);
  const boxRef = useRef<HTMLDivElement>(null);

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    const trimmed = q.trim();
    if (trimmed.length < 2) {
      return;
    }
    let active = true;
    const timer = setTimeout(() => {
      apiFetch<Array<Record<string, unknown>>>("/products/suggest", {
        query: { q: trimmed },
      })
        .then((data) => {
          if (!active) return;
          const list = Array.isArray(data) ? data : [];
          setResults(
            list.map((row) => {
              const rawPrice = toNumber(row.price as string | number | undefined, 0);
              const rawDiscount = row.discount_price ? toNumber(row.discount_price as string | number, 0) : null;
              return {
                id: String(row.id ?? ""),
                slug: typeof row.slug === "string" ? row.slug : undefined,
                title: String(row.title ?? row.name ?? ""),
                price: rawPrice > 0 ? rawPrice : undefined,
                discountPrice: rawDiscount && rawDiscount > 0 ? rawDiscount : null,
                image:
                  typeof row.image === "string"
                    ? row.image
                    : Array.isArray(row.images) && typeof row.images[0] === "string"
                      ? (row.images[0] as string)
                      : undefined,
                brand: typeof row.brand === "string" ? row.brand : undefined,
              };
            }),
          );
        })
        .catch(() => {
          if (active) setResults([]);
        });
    }, 250);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [q]);

  const submit = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed && !selectedCategory) return;
    if (trimmed) {
      const next = [trimmed, ...recent.filter((r) => r !== trimmed)].slice(0, 6);
      window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      setOverride(next);
    }
    setOpen(false);
    const params = new URLSearchParams();
    if (trimmed) params.set("q", trimmed);
    if (selectedCategory) params.set("category", selectedCategory);
    router.push(`/search?${params.toString()}`);
  };

  const showDropdown = open && (recent.length > 0 || (q.trim().length >= 2 && results.length > 0));

  return (
    <div ref={boxRef} className={cn("relative w-full", className)}>
      <form
        className="flex h-11 items-center overflow-hidden rounded-full border border-border bg-surface/90 shadow-xs transition-all focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/25"
        onSubmit={(e) => {
          e.preventDefault();
          submit(q);
        }}
      >
        <select
          aria-label="Filter by category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="hidden h-full max-w-[130px] border-r border-border bg-surface-2/60 px-3 text-xs font-medium text-foreground outline-none sm:block"
        >
          <option value="">All</option>
          {(categories ?? []).map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>

        <div className="relative flex flex-1 items-center">
          <Search className="pointer-events-none ml-3.5 size-4 shrink-0 text-text-muted" aria-hidden="true" />
          <input
            type="search"
            value={q}
            onChange={(e) => {
              const val = e.target.value;
              setQ(val);
              if (val.trim().length < 2) setResults([]);
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 180)}
            placeholder="Search CPUs, GPUs, laptops, brands…"
            aria-label="Search products"
            className="h-full w-full bg-transparent px-3 text-sm text-foreground placeholder:text-text-muted focus:outline-none"
          />
        </div>

        <button
          type="submit"
          aria-label="Submit search"
          className="mr-1 flex h-9 items-center gap-1.5 rounded-full bg-gradient-brand px-4 text-xs font-semibold text-white transition-all hover:brightness-110"
        >
          <span className="hidden sm:inline">Search</span>
          <Search className="size-3.5 sm:hidden" />
        </button>
      </form>

      {showDropdown ? (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
          {results.length > 0 && q.trim().length >= 2 ? (
            <ul className="max-h-80 divide-y divide-border/50 overflow-y-auto py-1">
              {results.map((r) => (
                <li key={r.id || r.title}>
                  <button
                    type="button"
                    className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-surface-2"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setOpen(false);
                      router.push(`/products/${r.slug ?? r.id}`);
                    }}
                  >
                    <div className="relative size-10 shrink-0 overflow-hidden rounded-lg bg-surface-2 p-1">
                      <ProductImage src={r.image} alt={r.title} fill sizes="40px" className="object-contain" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">{r.title}</p>
                      {r.brand ? <p className="text-[11px] text-text-muted">{r.brand}</p> : null}
                    </div>
                    {r.price ? (
                      <span className="shrink-0 font-display text-sm font-bold text-primary">
                        {formatBDT(r.discountPrice ?? r.price)}
                      </span>
                    ) : null}
                  </button>
                </li>
              ))}
            </ul>
          ) : recent.length > 0 ? (
            <div className="p-3">
              <p className="px-2 pb-2 text-[11px] font-bold uppercase tracking-wider text-text-muted">
                Recent searches
              </p>
              <div className="flex flex-wrap gap-1.5">
                {recent.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => {
                      setQ(r);
                      submit(r);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2/60 px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <Clock className="size-3 text-text-muted" />
                    {r}
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
