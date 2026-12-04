import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Breadcrumbs } from "./Breadcrumbs";

interface AdminShellProps {
  children: ReactNode;
  accent?: "admin" | "seller";
}

export function AdminShell({ children, accent = "admin" }: AdminShellProps) {
  return (
    <div
      className={cn(
        "min-h-dvh bg-slate-950 text-slate-100",
        accent === "seller" && "bg-[#04211a]",
      )}
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Breadcrumbs />
        <main className="min-h-[60vh]">{children}</main>
      </div>
    </div>
  );
}
