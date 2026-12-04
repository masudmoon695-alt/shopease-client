"use client";

import { TrendingUp } from "lucide-react";
import { AnimatedCounter, Reveal } from "@/components/shared/MotionPrimitives";

const STATS = [
  { value: 2500, suffix: "+", label: "Happy customers" },
  { value: 120, suffix: "+", label: "Verified sellers" },
  { value: 48, suffix: " hrs", label: "Avg. BD delivery" },
  { value: 100, suffix: "%", label: "Genuine products" },
];

export function HomeStats() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-hero p-8 text-white shadow-card sm:p-12">
          <div aria-hidden="true" className="absolute -right-12 -top-12 size-60 rounded-full bg-white/10 blur-3xl" />
          <div className="relative grid grid-cols-2 gap-8 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-white/80 sm:text-sm">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
          <p className="relative mt-8 flex items-center justify-center gap-2 text-xs font-medium text-white/90 sm:text-sm">
            <TrendingUp className="size-4" aria-hidden="true" /> Trusted by PC builders and tech buyers across Bangladesh
          </p>
        </div>
      </Reveal>
    </section>
  );
}
