"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";

const ROUTE_LABELS: Record<string, string> = {
  products: "Products",
  category: "Category",
  search: "Search",
  compare: "Compare",
  cart: "Cart",
  checkout: "Checkout",
  account: "Account",
  profile: "Profile",
  addresses: "Addresses",
  orders: "Orders",
  wishlist: "Wishlist",
  reviews: "My Reviews",
  notifications: "Notifications",
  track: "Track Order",
  seller: "Seller Dashboard",
  inventory: "Inventory",
  earnings: "Earnings",
  shop: "Shop Profile",
  settings: "Settings",
  admin: "Admin Dashboard",
  categories: "Categories",
  customers: "Customers",
  coupons: "Coupons",
  contact: "Contact Messages",
  about: "About Us",
  faq: "FAQ",
  shipping: "Shipping & Delivery",
  returns: "Returns & Refunds",
  privacy: "Privacy Policy",
  terms: "Terms of Service",
  login: "Sign In",
  signup: "Sign Up",
  "seller/signup": "Become a Seller",
  "admin-login": "Admin Login",
};

function formatLabel(segment: string): string {
  if (ROUTE_LABELS[segment]) return ROUTE_LABELS[segment];
  return segment
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function Breadcrumbs({ className, hideHome = false }: { className?: string; hideHome?: boolean }) {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className={cn("mb-4", className)}>
      <ol className="flex items-center gap-1.5 text-sm text-text-muted">
        {!hideHome && (
          <li>
            <Link href="/" className="flex items-center gap-1.5 hover:text-primary transition-colors">
              <Home className="size-4" />
              <span className="hidden sm:inline">Home</span>
            </Link>
          </li>
        )}
        {segments.map((segment, index) => {
          const isLast = index === segments.length - 1;
          const href = "/" + segments.slice(0, index + 1).join("/");
          const label = formatLabel(segment);

          return (
            <li key={segment} className="flex items-center gap-1.5">
              {!isLast && <ChevronRight className="size-4 text-text-muted" />}
              {isLast ? (
                <span className="font-display font-bold text-lg text-foreground truncate max-w-[300px]" aria-current="page">
                  {label}
                </span>
              ) : (
                <Link
                  href={href}
                  className="hover:text-primary transition-colors truncate max-w-[200px]"
                >
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}