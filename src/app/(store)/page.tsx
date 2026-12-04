import type { Metadata } from "next";
import {
  getBestSellers,
  getCategories,
  getFlashDeals,
  getNewArrivals,
  getProductFilters,
  getProducts,
} from "@/lib/api/products";
import { SectionErrorBoundary } from "@/components/shared/SectionErrorBoundary";
import { HomeHero } from "@/components/store/home/HomeHero";
import { HomeTrustStrip } from "@/components/store/home/HomeTrustStrip";
import { HomeCategories } from "@/components/store/home/HomeCategories";
import { HomeFlashDeals } from "@/components/store/home/HomeFlashDeals";
import { HomeNewArrivals } from "@/components/store/home/HomeNewArrivals";
import { HomePromoBanners } from "@/components/store/home/HomePromoBanners";
import { HomeBestSellers } from "@/components/store/home/HomeBestSellers";
import { HomeBrands } from "@/components/store/home/HomeBrands";
import { HomeTopRated } from "@/components/store/home/HomeTopRated";
import { HomeWhyChooseUs } from "@/components/store/home/HomeWhyChooseUs";
import { HomeStats } from "@/components/store/home/HomeStats";
import { HomeSellerCta } from "@/components/store/home/HomeSellerCta";
import { HomeNewsletter } from "@/components/store/home/HomeNewsletter";
import { HomeRecentlyViewed } from "@/components/store/home/HomeRecentlyViewed";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "ShopEase — Genuine PC Parts & Laptops",
  description:
    "Genuine product, official warranty, fast delivery across Bangladesh.",
};

export default async function Home() {
  const [dealsRes, arrivalsRes, bestRes, topRatedRes, categoriesRes, filtersRes] =
    await Promise.allSettled([
      getFlashDeals(),
      getNewArrivals(),
      getBestSellers(),
      getProducts({ sort: "top-rated", limit: 8 }),
      getCategories(),
      getProductFilters(),
    ]);

  const initialDeals = dealsRes.status === "fulfilled" ? dealsRes.value : [];
  const initialArrivals = arrivalsRes.status === "fulfilled" ? arrivalsRes.value : [];
  const initialBestSellers = bestRes.status === "fulfilled" ? bestRes.value : [];
  const initialTopRated = topRatedRes.status === "fulfilled" ? topRatedRes.value.data : [];
  const initialCategories = categoriesRes.status === "fulfilled" ? categoriesRes.value : [];
  const initialBrands =
    filtersRes.status === "fulfilled"
      ? (filtersRes.value.brands ?? []).map((b) => b.brand)
      : [];

  const promoPool = [...initialArrivals, ...initialDeals, ...initialBestSellers];

  return (
    <>
      <SectionErrorBoundary title="Featured spotlight">
        <HomeHero initialDeals={initialDeals} initialArrivals={initialArrivals} />
      </SectionErrorBoundary>

      <HomeTrustStrip />

      <SectionErrorBoundary title="Categories">
        <HomeCategories initialCategories={initialCategories} />
      </SectionErrorBoundary>

      <SectionErrorBoundary title="Flash deals">
        <HomeFlashDeals initialDeals={initialDeals} />
      </SectionErrorBoundary>

      <SectionErrorBoundary title="New arrivals">
        <HomeNewArrivals initialArrivals={initialArrivals} />
      </SectionErrorBoundary>

      <HomePromoBanners products={promoPool} />

      <SectionErrorBoundary title="Best sellers">
        <HomeBestSellers initialBestSellers={initialBestSellers} />
      </SectionErrorBoundary>

      <SectionErrorBoundary title="Featured brands">
        <HomeBrands initialBrands={initialBrands} />
      </SectionErrorBoundary>

      <SectionErrorBoundary title="Top rated">
        <HomeTopRated initialTopRated={initialTopRated} />
      </SectionErrorBoundary>

      <HomeWhyChooseUs />

      <HomeStats />

      <HomeSellerCta />

      <HomeNewsletter />

      <SectionErrorBoundary title="Recently viewed">
        <HomeRecentlyViewed />
      </SectionErrorBoundary>
    </>
  );
}
