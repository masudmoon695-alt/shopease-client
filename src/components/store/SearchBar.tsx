"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { apiFetch } from "@/lib/api/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const RECENT_KEY = "shopease-recent-searches";

interface Suggestion {
  id: string;
  title: string;
  price?: number;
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
  const [results, setResults] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [override, setOverride] = useState<string[] | null>(null);
  const recentRaw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const recent = override ?? (JSON.parse(recentRaw) as string[]);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trimmed = q.trim();
    if (trimmed.length < 2) return;
    const timer = setTimeout(() => {
      apiFetch<Array<Record<string, unknown>>>("/products/suggest", {
        query: { q: trimmed },
      })
        .then((data) =>
          setResults(
            (Array.isArray(data) ? data : []).map((row) => ({
              id: String(row.id ?? ""),
              title: String(row.title ?? row.name ?? ""),
              price: typeof row.price === "number" ? row.price : undefined,
              image:
                typeof row.image === "string"
                  ? row.image
                  : Array.isArray(row.images) && typeof row.images[0] === "string"
                    ? (row.images[0] as string)
                    : undefined,
              brand: typeof row.brand === "string" ? row.brand : undefined,
            })),
          ),
        )
        .catch(() => setResults([]));
    }, 300);
    return () => clearTimeout(timer);
  }, [q]);

  const submit = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    const next = [trimmed, ...recent.filter((r) => r !== trimmed)].slice(0, 8);
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    setOverride(next);
    setOpen(false);
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <div ref={boxRef} className={cn("relative w-full", className)}>
      <form
        className="flex items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          submit(q);
        }}
      >
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-text-muted" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 150)}
            placeholder="Search PC parts, laptops, brands…"
            aria-label="Search products"
            className="pl-10"
          />
        </div>
        <Button type="submit" size="lg" className="hidden h-11 rounded-full px-5 md:inline-flex">
          Search
        </Button>
      </form>

      {open && (recent.length > 0 || results.length > 0) ? (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
          {results.length > 0 ? (
            <ul className="max-h-80 overflow-y-auto py-2">
              {results.map((r) => (
                <li key={r.id || r.title}>
                  <button
                    type="button"
                    className="flex w-full items-center gap-3 px-4 py-2 text-left hover:bg-surface-2"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => submit(r.title)}
                  >
                    {r.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={r.image} alt={r.title} className="size-9 rounded-lg object-cover" />
                    ) : (
                      <span className="size-9 rounded-lg bg-surface-2" />
                    )}
                    <span className="flex-1 truncate text-sm font-medium">{r.title}</span>
                    {r.price ? <span className="text-sm font-semibold">৳ {r.price.toLocaleString()}</span> : null}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-3">
              <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-text-muted">Recent searches</p>
              <div className="flex flex-wrap gap-2">
                {recent.map((r) => (
                  <button
                    key={r}
                    type="button"
                    className="rounded-full border border-border px-3 py-1 text-xs text-text-muted hover:bg-surface-2"
                    onClick={() => submit(r)}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
