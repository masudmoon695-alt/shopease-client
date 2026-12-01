import { CheckCircle2 } from "lucide-react";

const ITEMS = [
  { icon: CheckCircle2, title: "Genuine guarantee", text: "Every product is genuine with a traceable source." },
  { icon: CheckCircle2, title: "Official warranty", text: "Manufacturer warranty included on all items." },
  { icon: CheckCircle2, title: "Fast delivery", text: "Delivery across Bangladesh within 48 hours." },
  { icon: CheckCircle2, title: "Secure checkout", text: "COD, bKash, Nagad, Visa and Mastercard." },
];

export function HomeWhyChooseUs() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-2xl border border-border bg-surface p-6">
              <span className="flex size-11 items-center justify-center rounded-xl bg-success/10 text-success">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-text-muted">{item.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
