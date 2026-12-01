"use client";

import { useQuery } from "@tanstack/react-query";
import { Cpu, Monitor, Laptop, Gamepad2, Keyboard, Mouse, Headphones, HardDrive } from "lucide-react";
import { apiFetch } from "@/lib/api/client";
import type { Category } from "@/lib/api/types";

const ICONS = [Cpu, Monitor, Laptop, Gamepad2, Keyboard, Mouse, Headphones, HardDrive];

export function HomeCategories() {
  const { data } = useQuery({ queryKey: ["categories"], queryFn: () => apiFetch<Category[]>("/categories") });
  const categories = data ?? [];

  if (categories.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-8">
        {categories.slice(0, 8).map((c, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <a
              key={c.id}
              href={`/category/${c.slug}`}
              className="group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-primary/10 via-surface to-accent/10 p-5 transition-all hover:-translate-y-1 hover:shadow-card"
            >
              <span className="absolute -right-4 -top-4 size-20 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-60" />
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <Icon className="size-6" />
              </span>
              <p className="mt-3 font-display font-semibold">{c.name}</p>
              <p className="text-xs text-text-muted">Shop now</p>
            </a>
          );
        })}
      </div>
    </section>
  );
}
