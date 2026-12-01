import type { Metadata } from "next";
import { StaticPage } from "@/components/shared/StaticPage";

export const metadata: Metadata = {
  title: "Shipping & Delivery | ShopEase",
};

export default function ShippingPage() {
  return (
    <StaticPage eyebrow="Shipping & delivery" title="Shipping and delivery">
      <p>
        Orders are dispatched within 24 hours of payment confirmation. Delivery across Bangladesh takes 2–5 business days,
        with Dhaka deliveries typically arriving faster.
      </p>
      <p>
        Delivery fees are calculated by our backend at checkout based on the delivery district. A minimum delivery charge
        applies within Dhaka, while most outside-district deliveries are free above a configurable threshold.
      </p>
      <p>
        You can track every order from the account dashboard under Orders, or use the tracking endpoint from the order
        detail page.
      </p>
    </StaticPage>
  );
}
