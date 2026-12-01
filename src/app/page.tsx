import type { Metadata } from "next";
import { Logo } from "@/components/logo/Logo";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "ShopEase — Genuine PC Parts & Laptops",
  description:
    "Genuine product, official warranty, fast delivery across Bangladesh.",
};

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-24 text-center">
      <Logo />
      <h1 className="max-w-2xl font-display text-4xl font-bold tracking-tight sm:text-5xl">
        Genuine PC parts &amp; laptops, delivered across Bangladesh
      </h1>
      <p className="max-w-xl text-text-muted">
        ShopEase sources genuine components and laptops with official warranty
        from trusted brands.
      </p>
      <a href="/products" className={buttonVariants({ size: "lg" })}>
        Start shopping
      </a>
    </div>
  );
}
