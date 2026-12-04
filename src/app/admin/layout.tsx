"use client";

import type { ReactNode } from "react";
import { DashboardShell } from "@/components/shared/DashboardShell";
import { RequireAuth } from "@/components/shared/RequireAuth";
import { LayoutDashboard, Package, ShoppingBag, Users, ShieldCheck, Box, Tag, MessageSquare, Settings } from "lucide-react";

const ADMIN_NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/categories", label: "Categories", icon: Tag },
  { href: "/admin/inventory", label: "Inventory", icon: Box },
  { href: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/sellers", label: "Sellers", icon: ShieldCheck },
  { href: "/admin/reviews", label: "Reviews", icon: MessageSquare },
  { href: "/admin/coupons", label: "Coupons", icon: Tag },
  { href: "/admin/contact", label: "Contact", icon: MessageSquare },
  { href: "/admin/settings", label: "Settings", icon: Settings },
  { href: "/admin/profile", label: "Profile", icon: Settings },
] as const;

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <RequireAuth requiredRole="admin">
      <DashboardShell role="admin" navItems={ADMIN_NAV} title="Admin dashboard">{children}</DashboardShell>
    </RequireAuth>
  );
}
