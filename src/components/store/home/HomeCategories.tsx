"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  Camera,
  Cpu,
  Gamepad2,
  HardDrive,
  Headphones,
  Keyboard,
  Laptop,
  Monitor,
  Mouse,
  Printer,
  Smartphone,
  Wifi,
} from "lucide-react";
import { getCategories } from "@/lib/api/products";
import type { Category } from "@/lib/api/types";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { StaggerGrid, StaggerItem } from "@/components/shared/MotionPrimitives";
import { Skeleton } from "@/components/ui/skeleton";

function pickCategoryIcon(slug: string, name: string) {
  const key = `${slug} ${name}`.toLowerCase();
  if (key.includes("laptop")) return Laptop;
  if (key.includes("monitor") || key.includes("display")) return Monitor;
  if (key.includes("mobile") || key.includes("phone")) return Smartphone;
  if (key.includes("gaming") || key.includes("console")) return Gamepad2;
  if (key.includes("keyboard")) return Keyboard;
  if (key.includes("mouse")) return Mouse;
  if (key.includes("audio") || key.includes("headphone") || key.includes("speaker")) return Headphones;
  if (key.includes("storage") || key.includes("ssd") || key.includes("drive")) return HardDrive;
  if (key.includes("network") || key.includes("router") || key.includes("wifi")) return Wifi;
  if (key.includes("printer") || key.includes("scanner")) return Printer;
  if (key.includes("camera") || key.includes("photo")) return Camera;
  return Cpu;
}

const TILE_GRADIENTS = [
  "from-indigo-500/12 via-surface to-violet-500/10",
  "from-cyan-500/12 via-surface to-indigo-500/10",
  "from-violet-500/12 via-surface to-fuchsia-500/10",
  "from-emerald-500/12 via-surface to-teal-500/10",
];

export function HomeCategories({ initialCategories }: { initialCategories?: Category[] }) {
  const { data, isPending } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
    initialData: initialCategories && initialCategories.length > 0 ? initialCategories : undefined,
    staleTime: 5 * 60 * 1000,
  });

  const categories = (data ?? []).slice(0, 8);

  if (isPending && categories.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <Skeleton className="mb-8 h-12 w-64 rounded-xl" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-36 rounded-2xl" />
          ))}
        </div>
      </section>
    );
  }

  if (categories.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <SectionHeader
        eyebrow="Browse catalogue"
        title="Shop by category"
        subtitle="Explore genuine components, laptops, and accessories across every department."
        viewAllHref="/products"
      />

      <StaggerGrid className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-8">
        {categories.map((c, i) => {
          const Icon = pickCategoryIcon(c.slug, c.name);
          const gradient = TILE_GRADIENTS[i % TILE_GRADIENTS.length];
          return (
            <StaggerItem key={c.id}>
              <Link
                href={`/category/${c.slug}`}
                className={`group hover-glow-card relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border bg-linear-to-br ${gradient} p-4 shadow-card`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-5 -top-5 size-20 rounded-full bg-primary/10 blur-xl transition-opacity group-hover:opacity-100 opacity-50"
                />
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary-soft text-primary transition-transform duration-200 group-hover:scale-110">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="mt-4">
                  <p className="line-clamp-1 font-display text-sm font-bold text-foreground">
                    {c.name}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-text-muted transition-colors group-hover:text-primary">
                    {typeof c.product_count === "number" ? `${c.product_count} items` : "Explore"}
                    <ArrowRight className="size-3 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                  </p>
                </div>
              </Link>
            </StaggerItem>
          );
        })}
      </StaggerGrid>
    </section>
  );
}
