import type { Metadata } from "next";
import { StaticPage } from "@/components/shared/StaticPage";
import { FaqAccordion } from "@/components/store/FaqAccordion";

export const metadata: Metadata = {
  title: "FAQ | ShopEase",
};

export default function FaqPage() {
  return (
    <StaticPage eyebrow="Help center" title="Frequently asked questions">
      <FaqAccordion />
    </StaticPage>
  );
}
