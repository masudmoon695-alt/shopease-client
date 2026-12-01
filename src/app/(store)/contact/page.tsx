import type { Metadata } from "next";
import { StaticPage } from "@/components/shared/StaticPage";
import { ContactForm } from "@/components/store/ContactForm";

export const metadata: Metadata = {
  title: "Contact | ShopEase",
};

export default function ContactPage() {
  return (
    <StaticPage eyebrow="Get in touch" title="Contact us">
      <p>Questions about an order, a product or selling with us? Send us a message and our team will get back to you.</p>
      <ContactForm />
    </StaticPage>
  );
}
