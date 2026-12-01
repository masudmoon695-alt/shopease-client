import type { Metadata } from "next";
import { StaticPage } from "@/components/shared/StaticPage";

export const metadata: Metadata = {
  title: "Returns & Refunds | ShopEase",
};

export default function ReturnsPage() {
  return (
    <StaticPage eyebrow="Returns & refunds" title="Returns and refunds">
      <p>You may request a return within 7 days of delivery for eligible items.</p>
      <p>
        To start a return, open your order from the account dashboard and use the cancel/return action while the order is
        still within the eligible window. Refunds are issued to the original payment method once the return is approved.
      </p>
      <p>
        Orders cancelled before dispatch are refunded immediately. Cash on Delivery orders follow the same return flow
        after delivery.
      </p>
    </StaticPage>
  );
}
