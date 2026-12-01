import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo/Logo";

export function HomeSellerCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-400 p-10 text-white sm:p-14">
        <div aria-hidden="true" className="absolute -right-16 -top-16 size-56 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight">Sell on ShopEase</h2>
            <p className="mt-2 max-w-xl text-white/85">
              Open your shop in days and reach thousands of buyers looking for genuine PC parts.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Logo iconOnly />
            <Button size="lg" className="bg-white text-emerald-700 hover:bg-white/90">
              Become a seller <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
