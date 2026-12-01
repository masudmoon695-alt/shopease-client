"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  { label: "Shop", href: "/products" },
  { label: "Deals", href: "/products?sort=discount" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-lg",
        scrolled && "shadow-[0_8px_30px_-12px_rgba(15,23,42,0.25)]",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="ShopEase home" className="shrink-0">
          <Logo />
        </Link>

        <div className="mx-2 hidden w-full max-w-xl flex-1 md:block">
          <SearchBar />
        </div>

        <div className="ml-auto flex items-center gap-1 md:gap-2">
          <MegaMenu className="hidden lg:block" />
          <WishlistButton className="hidden md:inline-flex" />
          <CartButton />
          <ThemeToggle />
          <UserMenu />
        </div>
      </div>

      <div className="border-t border-border/70 bg-surface/60">
        <nav className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-2 sm:px-6 lg:px-8">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-colors hover:bg-surface-2",
                pathname === item.href.split("?")[0] ? "bg-primary-soft text-primary" : "text-text-muted",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
