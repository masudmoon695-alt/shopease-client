import { BadgeCheck, Headphones, ShieldCheck, Truck } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/shared/MotionPrimitives";

const ITEMS = [
  {
    icon: BadgeCheck,
    title: "Genuine guarantee",
    text: "Every component and laptop is sourced from authorised brand distributors.",
  },
  {
    icon: ShieldCheck,
    title: "Official warranty",
    text: "Full manufacturer-backed warranty honoured across Bangladesh.",
  },
  {
    icon: Truck,
    title: "Fast BD delivery",
    text: "24-hour express inside Dhaka and 48–72h nationwide courier.",
  },
  {
    icon: Headphones,
    title: "Dedicated support",
    text: "Local tech specialists ready to help with builds and returns.",
  },
];

export function HomeWhyChooseUs() {
  return (
    <section className="border-y border-border/60 bg-surface-2/60 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="The ShopEase promise"
            title="Why builders &amp; buyers choose us"
            subtitle="Genuine product, official warranty, fast delivery across Bangladesh."
          />
        </Reveal>
        <StaggerGrid className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
                <div className="hover-glow-card flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-card">
                  <span className="flex size-12 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-muted">{item.text}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
