import type { Metadata } from "next";
import { StoreShell } from "@/components/shared/StoreShell";
import { HomeHero } from "@/components/store/home/HomeHero";
import { HomeTrustStrip } from "@/components/store/home/HomeTrustStrip";
import { HomeCategories } from "@/components/store/home/HomeCategories";
import { HomeFlashDeals } from "@/components/store/home/HomeFlashDeals";
import { HomeNewArrivals } from "@/components/store/home/HomeNewArrivals";
import { HomePromoBanners } from "@/components/store/home/HomePromoBanners";
import { HomeBestSellers } from "@/components/store/home/HomeBestSellers";
import { HomeBrands } from "@/components/store/home/HomeBrands";
import { HomeWhyChooseUs } from "@/components/store/home/HomeWhyChooseUs";
import { HomeStats } from "@/components/store/home/HomeStats";
import { HomeSellerCta } from "@/components/store/home/HomeSellerCta";
import { HomeNewsletter } from "@/components/store/home/HomeNewsletter";
import { HomeRecentlyViewed } from "@/components/store/home/HomeRecentlyViewed";
import { Logo } from "@/components/logo/Logo";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ShopEase — Genuine PC Parts & Laptops",
  description:
    "Genuine product, official warranty, fast delivery across Bangladesh.",
};

export default function Home() {
  return (
    <StoreShell>
      <HomeHero />
      <HomeTrustStrip />
      <HomeCategories />
      <HomeFlashDeals />
      <HomeNewArrivals />
      <HomePromoBanners />
      <HomeBestSellers />
      <HomeBrands />
      <HomeWhyChooseUs />
      <HomeStats />
      <HomeSellerCta />
      <HomeNewsletter />
      <HomeRecentlyViewed />

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6 rounded-3xl bg-gradient-to-r from-primary via-primary-2 to-accent p-10 text-center text-white sm:p-14">
          <Logo iconOnly />
          <h2 className="font-display text-3xl font-bold tracking-tight">Ready to build your next rig?</h2>
          <p className="max-w-xl text-white/85">Shop genuine PC parts with official warranty and fast delivery.</p>
          <Link href="/products" className={buttonVariants({ size: "lg", variant: "secondary" })}>
            Start shopping
          </Link>
        </div>
      </section>
    </StoreShell>
  );
}
