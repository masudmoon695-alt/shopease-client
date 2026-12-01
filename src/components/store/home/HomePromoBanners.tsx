import Link from "next/link";
import { Button } from "@/components/ui/button";

export function HomePromoBanners() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <div className="grid gap-4 lg:grid-cols-2">
        <Link
          href="/products"
          className="group relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 p-8 text-white transition-transform hover:-translate-y-1 sm:p-10"
        >
          <div aria-hidden="true" className="absolute -right-10 -top-10 size-44 rounded-full bg-white/10 blur-2xl" />
          <p className="text-xs font-bold uppercase tracking-widest text-white/80">Build your dream PC</p>
          <h3 className="mt-2 font-display text-3xl font-bold">Components that power your rig</h3>
          <p className="mt-2 max-w-md text-white/85">CPU, GPU, RAM, storage and cooling — all genuine, all in stock.</p>
          <Button className="mt-6 bg-white text-indigo-700 hover:bg-white/90">Shop PC parts</Button>
        </Link>
        <Link
          href="/products?discountOnly=true"
          className="group relative overflow-hidden rounded-3xl bg-gradient-to-r from-cyan-600 via-sky-600 to-blue-700 p-8 text-white transition-transform hover:-translate-y-1 sm:p-10"
        >
          <div aria-hidden="true" className="absolute -bottom-12 -right-6 size-44 rounded-full bg-white/10 blur-2xl" />
          <p className="text-xs font-bold uppercase tracking-widest text-white/80">Laptop season</p>
          <h3 className="mt-2 font-display text-3xl font-bold">Laptop deals up to 40% off</h3>
          <p className="mt-2 max-w-md text-white/85">Genuine laptops with official warranty and fast delivery.</p>
          <Button className="mt-6 bg-white text-sky-700 hover:bg-white/90">View laptop deals</Button>
        </Link>
      </div>
    </section>
  );
}
