"use client";

import { TrendingUp } from "lucide-react";

const STATS = [
  { value: 2500, suffix: "+", label: "Happy customers" },
  { value: 120, suffix: "+", label: "Verified sellers" },
  { value: 48, suffix: " hrs", label: "Avg. delivery" },
  { value: 100, suffix: "%", label: "Genuine products" },
];

export function HomeStats() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-gradient-to-r from-primary via-primary-2 to-accent p-8 text-white sm:p-12">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-4xl font-bold sm:text-5xl">
                {s.value}
                <span className="ml-0.5 text-lg font-semibold">{s.suffix}</span>
              </p>
              <p className="mt-1 text-sm text-white/80">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 flex items-center justify-center gap-2 text-sm text-white/85">
          <TrendingUp className="size-4" /> Trusted across Bangladesh since 2021
        </p>
      </div>
    </section>
  );
}
