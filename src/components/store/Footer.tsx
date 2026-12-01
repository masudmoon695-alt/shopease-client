import { Logo } from "@/components/logo/Logo";
import { ThemeToggle } from "@/components/store/ThemeToggle";
import { cn } from "@/lib/utils";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/products" },
  { label: "Deals", href: "/products?sort=discount" },
  { label: "About", href: "/about" },
];

const CUSTOMER_SERVICE = [
  { label: "Help center", href: "/help" },
  { label: "Shipping & delivery", href: "/shipping" },
  { label: "Returns & refunds", href: "/returns" },
];

export function Footer({ className }: { className?: string }) {
  return (
    <footer className={cn("border-t border-border bg-surface/60", className)}>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-text-muted">
            Genuine PC components and laptops with official warranty, fast delivery across Bangladesh.
          </p>
          <div className="mt-4">
            <ThemeToggle />
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-text-muted">Quick links</h3>
          <ul className="mt-4 space-y-2">
            {QUICK_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-text-muted hover:text-primary">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-text-muted">Customer service</h3>
          <ul className="mt-4 space-y-2">
            {CUSTOMER_SERVICE.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-text-muted hover:text-primary">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-text-muted">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm text-text-muted">
            <li>support@shopease.com</li>
            <li>+880 1700000000</li>
            <li>Dhaka, Bangladesh</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-sm text-text-muted sm:px-6 lg:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} ShopEase. All rights reserved.</p>
          <p>Genuine product · Official warranty · Fast delivery</p>
        </div>
      </div>
    </footer>
  );
}
