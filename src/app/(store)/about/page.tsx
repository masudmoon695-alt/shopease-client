import type { Metadata } from "next";
import { StaticPage } from "@/components/shared/StaticPage";

export const metadata: Metadata = {
  title: "About | ShopEase",
};

export default function AboutPage() {
  return (
    <StaticPage eyebrow="Our story" title="Built for Bangladesh’s PC builders">
      <p>
        ShopEase started with a simple frustration: finding genuine PC components and laptops in Bangladesh meant juggling
        grey-market imports, inflated prices and no warranty. We set out to build a store that fixes all three.
      </p>
      <p>
        Today we stock genuine desktop PC components — CPUs, GPUs, RAM, storage and cooling — alongside official laptops,
        all with verified warranties and delivery across Bangladesh.
      </p>
      <p>
        Every product in our catalogue is sourced through official distributors and inspected before dispatch. Our sellers
        are vetted businesses, and our support team answers in Bengali and English.
      </p>
    </StaticPage>
  );
}
