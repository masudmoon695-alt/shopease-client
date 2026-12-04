import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/lib/api/types";
import { getProductImages } from "@/lib/formatters";
import { ProductImage } from "@/components/shared/ProductImage";

export function HomePromoBanners({ products }: { products?: Product[] }) {
  const list = products ?? [];
  const pcPart = list.find((p) => (p.category_slug ?? "").includes("pc") && getProductImages(p).length > 0);
  const laptop = list.find((p) => (p.category_slug ?? "").includes("laptop") && getProductImages(p).length > 0);

  return (
    <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <div className="grid gap-5 lg:grid-cols-2">
        <Link
          href="/category/pc-components"
          className="group relative flex min-h-[240px] items-center justify-between gap-4 overflow-hidden rounded-3xl bg-linear-to-br from-indigo-600 via-violet-600 to-purple-700 p-7 text-white shadow-card transition-transform duration-300 hover:-translate-y-1 sm:p-9"
        >
          <div aria-hidden="true" className="absolute -left-10 -top-10 size-48 rounded-full bg-white/10 blur-2xl" />
          <div className="relative z-10 max-w-xs">
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-widest">
              Build your PC
            </span>
            <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
              Components that power your rig
            </h3>
            <p className="mt-2 text-sm text-white/85">
              CPUs, motherboards, GPUs, DDR5 RAM &amp; NVMe storage with official warranty.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-bold text-indigo-700 shadow-sm transition-transform group-hover:translate-x-1">
              Shop PC parts <ArrowRight className="size-3.5" />
            </span>
          </div>
          {pcPart ? (
            <div className="relative hidden size-40 shrink-0 overflow-hidden rounded-2xl bg-white/15 p-3 backdrop-blur-sm sm:block">
              <ProductImage
                src={getProductImages(pcPart)[0]}
                alt={pcPart.title}
                fill
                sizes="160px"
                className="object-contain p-2 transition-transform duration-300 group-hover:scale-110"
              />
            </div>
          ) : null}
        </Link>

        <Link
          href="/category/laptops"
          className="group relative flex min-h-[240px] items-center justify-between gap-4 overflow-hidden rounded-3xl bg-linear-to-br from-cyan-600 via-sky-600 to-blue-700 p-7 text-white shadow-card transition-transform duration-300 hover:-translate-y-1 sm:p-9"
        >
          <div aria-hidden="true" className="absolute -bottom-12 -right-6 size-48 rounded-full bg-white/10 blur-2xl" />
          <div className="relative z-10 max-w-xs">
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-widest">
              Laptop deals
            </span>
            <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight sm:text-3xl">
              Work, create &amp; game anywhere
            </h3>
            <p className="mt-2 text-sm text-white/85">
              Ultrabooks, MacBooks, and RTX gaming laptops at competitive BDT prices.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-bold text-sky-700 shadow-sm transition-transform group-hover:translate-x-1">
              Explore laptops <ArrowRight className="size-3.5" />
            </span>
          </div>
          {laptop ? (
            <div className="relative hidden size-40 shrink-0 overflow-hidden rounded-2xl bg-white/15 p-3 backdrop-blur-sm sm:block">
              <ProductImage
                src={getProductImages(laptop)[0]}
                alt={laptop.title}
                fill
                sizes="160px"
                className="object-contain p-2 transition-transform duration-300 group-hover:scale-110"
              />
            </div>
          ) : null}
        </Link>
      </div>
    </section>
  );
}
