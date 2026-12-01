import Link from "next/link";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-primary-soft text-primary">
        <Search className="size-8" aria-hidden="true" />
      </span>
      <h1 className="mt-6 font-display text-4xl font-bold tracking-tight">Page not found</h1>
      <p className="mt-3 text-text-muted">Sorry, we couldn’t find the page you were looking for.</p>
      <form action="/search" method="get" className="mt-8 flex gap-2">
        <input
          name="q"
          type="search"
          placeholder="Search products, brands..."
          aria-label="Search products"
          className="h-11 w-full rounded-xl border border-border bg-surface px-4 text-sm text-foreground outline-none focus-visible:border-primary focus-visible:ring-[3px] focus-visible:ring-primary/30"
        />
        <Button type="submit">Search</Button>
      </form>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href="/products" className="text-sm font-semibold text-primary underline-offset-4 hover:underline">
          Browse all products
        </Link>
        <Link href="/" className="text-sm font-semibold text-text-muted underline-offset-4 hover:underline">
          Back to home
        </Link>
      </div>
    </div>
  );
}
