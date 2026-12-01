import type { Metadata } from "next";
import { CompareView } from "@/components/store/CompareView";

export const metadata: Metadata = {
  title: "Compare products | ShopEase",
  description: "Compare up to 4 products side by side.",
};

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-display text-3xl font-bold tracking-tight">Compare products</h1>
      <p className="mt-1 text-sm text-text-muted">Select up to 4 products from the catalogue and compare them side by side.</p>
      <div className="mt-8">
        <CompareView />
      </div>
    </div>
  );
}
