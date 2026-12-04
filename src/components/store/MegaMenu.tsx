"use client";

import { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ChevronDown, Cpu, Gamepad2, HardDrive, Headphones, Keyboard, Laptop, Monitor, Mouse, Printer, Smartphone, Wifi } from "lucide-react";
import { getCategories } from "@/lib/api/products";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function getCategoryIcon(slug: string) {
  const s = slug.toLowerCase();
  if (s.includes("laptop")) return Laptop;
  if (s.includes("monitor") || s.includes("display")) return Monitor;
  if (s.includes("mobile") || s.includes("phone")) return Smartphone;
  if (s.includes("gaming") || s.includes("console")) return Gamepad2;
  if (s.includes("keyboard")) return Keyboard;
  if (s.includes("mouse")) return Mouse;
  if (s.includes("audio") || s.includes("head")) return Headphones;
  if (s.includes("storage") || s.includes("ssd")) return HardDrive;
  if (s.includes("network") || s.includes("router")) return Wifi;
  if (s.includes("printer")) return Printer;
  return Cpu;
}

export function MegaMenu({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
    staleTime: 5 * 60 * 1000,
  });

  const list = categories ?? [];

  return (
    <div
      className={cn("relative", className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Button
        variant="ghost"
        size="sm"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="hidden items-center gap-1 rounded-full lg:inline-flex"
      >
        Categories
        <ChevronDown className={cn("size-4 transition-transform duration-200", open && "rotate-180")} />
      </Button>

      {open && list.length > 0 ? (
        <div className="absolute right-0 top-full z-50 w-[440px] pt-2">
          <div className="rounded-2xl border border-border bg-surface p-4 shadow-card">
            <div className="mb-3 flex items-center justify-between px-2">
              <span className="text-xs font-bold uppercase tracking-wider text-text-muted">
                Browse categories
              </span>
              <Link
                href="/products"
                onClick={() => setOpen(false)}
                className="text-xs font-semibold text-primary hover:underline"
              >
                All products
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {list.map((c) => {
                const Icon = getCategoryIcon(c.slug);
                return (
                  <Link
                    key={c.id}
                    href={`/category/${c.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-primary-soft hover:text-primary"
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-primary">
                      <Icon className="size-4" />
                    </span>
                    <span className="truncate">{c.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
