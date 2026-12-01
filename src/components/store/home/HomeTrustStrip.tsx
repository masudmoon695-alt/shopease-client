import { ShieldCheck, Truck, BadgeCheck, RotateCcw, CreditCard } from "lucide-react";

const ITEMS = [
  { icon: BadgeCheck, title: "Genuine products", text: "Sourced from brands or authorised distributors." },
  { icon: ShieldCheck, title: "Official warranty", text: "Full manufacturer warranty on all items." },
  { icon: Truck, title: "Fast delivery", text: "Across Bangladesh, inside Dhaka within 24h." },
  { icon: CreditCard, title: "Secure payment", text: "COD, bKash, Nagad, Visa and Mastercard." },
  { icon: RotateCcw, title: "Easy returns", text: "30-day hassle-free returns." },
];

export function HomeTrustStrip() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Icon className="size-5" />
              </span>
              <div>
                <p className="text-sm font-semibold">{item.title}</p>
                <p className="text-xs text-text-muted">{item.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
