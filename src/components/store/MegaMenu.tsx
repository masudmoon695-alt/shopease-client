"use client";

import { useQuery } from "@tanstack/react-query";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { apiFetch } from "@/lib/api/client";
import type { Category } from "@/lib/api/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function MegaMenu({ className }: { className?: string }) {
  const { data } = useQuery({
    queryKey: ["categories"],
    queryFn: () => apiFetch<Category[]>("/categories"),
  });

  const categories = data ?? [];

  if (categories.length === 0) {
    return <Button variant="ghost" size="sm" className={cn("hidden lg:inline-flex", className)}>Categories</Button>;
  }

  return (
    <div className={cn("relative", className)}>
      <Button variant="ghost" size="sm" className="hidden lg:inline-flex">
        <span className="inline-flex items-center gap-1">
          Categories <ChevronDown className="size-4" />
        </span>
      </Button>
      <div className="absolute left-0 top-full z-50 mt-2 hidden w-64 rounded-2xl border border-border bg-surface p-2 shadow-card lg:block">
        <ul className="max-h-80 overflow-y-auto py-1">
          {categories.map((c) => (
            <li key={c.id}>
              <Link href={`/category/${c.slug}`} className="block rounded-xl px-3 py-2 text-sm hover:bg-surface-2">
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
