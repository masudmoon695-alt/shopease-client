"use client";

import { useEffect, useState } from "react";
import { Cpu, Laptop, ShieldCheck, Truck, BadgeCheck } from "lucide-react";
import { Logo } from "@/components/logo/Logo";
import { cn } from "@/lib/utils";

const BENEFITS = [
  { icon: BadgeCheck, title: "Genuine products", text: "Every part sourced directly from brands or authorised distributors." },
  { icon: ShieldCheck, title: "Official warranty", text: "Full manufacturer warranty on all PC components and laptops." },
  { icon: Truck, title: "Fast delivery", text: "Delivery across Bangladesh within 24–48 hours, inside Dhaka faster." },
];

export function AuthBrandPanel({
  accent = "customer",
  className,
}: {
  accent?: "customer" | "seller" | "admin";
  className?: string;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % BENEFITS.length), 4500);
    return () => clearInterval(timer);
  }, []);

  const ActiveIcon = BENEFITS[index].icon;

  return (
    <aside
      className={cn(
        "relative hidden overflow-hidden bg-gradient-to-br from-primary via-primary-2 to-accent text-white md:flex md:w-1/2 md:min-h-[560px]",
        accent === "seller" && "from-emerald-600 via-teal-600 to-emerald-400",
        accent === "admin" && "from-slate-900 via-slate-800 to-indigo-950",
        className,
      )}
    >
      <div aria-hidden="true" className="absolute -top-24 -right-24 size-72 rounded-full bg-white/10 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-32 -left-16 size-80 rounded-full bg-accent/30 blur-3xl" />
      <div className="relative z-10 flex h-full flex-col justify-between p-10">
        <Logo iconOnly />
        <div className="space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
            <ActiveIcon className="size-3.5" aria-hidden="true" />
            {BENEFITS[index].title}
          </span>
          <h2 className="font-display text-3xl font-bold tracking-tight">{BENEFITS[index].text}</h2>
        </div>
        <div className="flex items-center gap-4 text-white/80">
          <div className="flex -space-x-3">
            <span className="size-9 rounded-full bg-white/20" />
            <span className="size-9 rounded-full bg-white/30" />
            <span className="size-9 rounded-full bg-white/40" />
          </div>
          <p className="text-sm">Trusted by thousands of buyers across Bangladesh</p>
        </div>
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute right-8 top-1/3 hidden text-white/20 lg:block">
        <Cpu className="size-40" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute bottom-10 right-16 hidden text-white/15 lg:block">
        <Laptop className="size-44" />
      </div>
    </aside>
  );
}
