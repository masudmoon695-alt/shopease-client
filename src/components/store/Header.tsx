"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getCategories } from "@/lib/api/products";
import { Logo } from "@/components/logo/Logo";
import { SearchBar } from "@/components/store/SearchBar";
import { MegaMenu } from "@/components/store/MegaMenu";
import { WishlistButton } from "@/components/store/WishlistButton";
import { CartButton } from "@/components/store/CartButton";
import { ThemeToggle } from "@/components/store/ThemeToggle";
import { UserMenu } from "@/components/store/UserMenu";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "All Products", href: "/products" },
  { label: "Deals", href: "/products?discountOnly=true" },
  { label: "Compare", href: "/compare" },
  { label: "Track Order", href: "/account/track" },
  { label: "Become a Seller", href: "/seller/signup" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const pathname = usePathname();

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl transition-all duration-200",
          scrolled && "shadow-[0_10px_30px_-14px_rgba(15,23,42,0.28)] dark:bg-background/85",
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center gap-3 px-4 transition-all duration-200 sm:px-6 lg:px-8",
            scrolled ? "h-[60px]" : "h-[72px]",
          )}
        >
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="flex size-10 items-center justify-center rounded-full text-foreground hover:bg-surface-2 md:hidden"
          >
            <Menu className="size-5" />
          </button>

          <Link href="/" aria-label="ShopEase home" className="shrink-0">
            <Logo />
          </Link>

          <div className="mx-3 hidden w-full max-w-xl flex-1 md:block">
            <SearchBar />
          </div>

          <div className="ml-auto flex items-center gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={() => setMobileSearchOpen((v) => !v)}
              aria-label="Toggle search"
              className="flex size-10 items-center justify-center rounded-full text-foreground hover:bg-surface-2 md:hidden"
            >
              <Search className="size-5" />
            </button>
            <MegaMenu />
            <WishlistButton className="hidden sm:inline-flex" />
            <CartButton />
            <ThemeToggle />
            <UserMenu />
          </div>
        </div>

        {mobileSearchOpen ? (
          <div className="border-t border-border bg-background px-4 py-3 md:hidden">
            <SearchBar />
          </div>
        ) : null}

        <div className="hidden border-t border-border/70 bg-surface/50 md:block">
          <nav
            aria-label="Main navigation"
            className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-1.5 sm:px-6 lg:px-8"
          >
            {NAV_ITEMS.map((item) => {
              const baseHref = item.href.split("?")[0];
              const isActive =
                baseHref === "/" ? pathname === "/" : pathname === baseHref;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors hover:bg-surface-2 hover:text-foreground",
                    isActive
                      ? "bg-primary-soft text-primary"
                      : "text-text-muted",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {mobileMenuOpen ? (
        <div className="fixed inset-0 z-[70] md:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
          <div className="absolute inset-0 bg-black/55 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-[84%] max-w-xs flex-col border-r border-border bg-surface p-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <Logo />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-full p-2 hover:bg-surface-2"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="mt-4 flex-1 space-y-6 overflow-y-auto">
              <div>
                <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-text-muted">Menu</p>
                <ul className="mt-2 space-y-1">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-surface-2"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              {categories && categories.length > 0 ? (
                <div>
                  <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-text-muted">Categories</p>
                  <ul className="mt-2 space-y-1">
                    {categories.map((c) => (
                      <li key={c.id}>
                        <Link
                          href={`/category/${c.slug}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block rounded-xl px-3 py-2 text-sm text-text-muted hover:bg-surface-2 hover:text-foreground"
                        >
                          {c.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}
