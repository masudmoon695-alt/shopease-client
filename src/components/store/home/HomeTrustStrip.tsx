import { BadgeCheck, CreditCard, ShieldCheck, Truck } from "lucide-react";

const ITEMS = [
  { icon: BadgeCheck, title: "100% Genuine", text: "Sourced from authorised brands" },
  { icon: ShieldCheck, title: "Official Warranty", text: "Full manufacturer coverage" },
  { icon: Truck, title: "Fast BD Delivery", text: "24h Dhaka · 48-72h nationwide" },
  { icon: CreditCard, title: "Secure Payments", text: "COD, bKash, Nagad, Visa & MC" },
];

export function HomeTrustStrip() {
  return (
    <section aria-label="ShopEase guarantees" className="relative z-20 -mt-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 rounded-2xl border border-border/80 bg-surface/85 p-3 shadow-card backdrop-blur-xl sm:p-4 lg:grid-cols-4">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors hover:bg-surface-2/70"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-foreground">{item.title}</p>
                <p className="truncate text-xs text-text-muted">{item.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
