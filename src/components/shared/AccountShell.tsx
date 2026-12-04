import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Breadcrumbs } from "./Breadcrumbs";

interface AccountShellProps {
  children: ReactNode;
  accent?: "customer" | "seller";
}

export function AccountShell({ children, accent = "customer" }: AccountShellProps) {
  return (
    <div
      className={cn(
        "min-h-dvh bg-background",
        accent === "seller" && "bg-[#f2faf7]",
      )}
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs />
        <main className="min-h-[60vh]">{children}</main>
      </div>
    </div>
  );
}

export function SellerShell({ children }: { children: ReactNode }) {
  return <AccountShell accent="seller">{children}</AccountShell>;
}
