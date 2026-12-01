import type { Metadata } from "next";
import { StaticPage } from "@/components/shared/StaticPage";

export const metadata: Metadata = {
  title: "Privacy Policy | ShopEase",
};

export default function PrivacyPage() {
  return (
    <StaticPage eyebrow="Legal" title="Privacy policy">
      <p>This policy describes how ShopEase collects, uses and protects your personal data when you shop or sell on the platform.</p>
      <p>We collect only the data required for orders, payments and seller onboarding. Payment card details are handled by the third-party gateway and never touch our servers.</p>
      <p>Your data is stored on the server and is never sold to third parties.</p>
    </StaticPage>
  );
}
