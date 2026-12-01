import type { Metadata } from "next";
import { StaticPage } from "@/components/shared/StaticPage";

export const metadata: Metadata = {
  title: "Terms & Conditions | ShopEase",
};

export default function TermsPage() {
  return (
    <StaticPage eyebrow="Legal" title="Terms and conditions">
      <p>By using ShopEase you agree to our terms of service, including the order, payment and return policies described on this site.</p>
      <p>All prices are listed in Bangladeshi Taka (BDT) and exclude applicable taxes unless stated otherwise.</p>
    </StaticPage>
  );
}
