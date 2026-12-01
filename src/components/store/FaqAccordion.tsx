"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ_ITEMS = [
  {
    id: "ordering",
    question: "How do I place an order?",
    answer: "Add products to your cart, proceed to checkout, and confirm your delivery address and payment method. You can pay by Cash on Delivery or online via bKash, Nagad, Visa or Mastercard.",
  },
  {
    id: "shipping",
    question: "How long does delivery take?",
    answer: "Orders are dispatched within 24 hours and delivered within 2–5 business days across Bangladesh. Dhaka deliveries usually arrive faster than outside-district deliveries.",
  },
  {
    id: "warranty",
    question: "Do the products come with a warranty?",
    answer: "Yes. Every genuine product ships with the official manufacturer warranty. Warranty claims are handled through the seller.",
  },
  {
    id: "payment",
    question: "Which payment methods are supported?",
    answer: "Cash on Delivery plus online payments through bKash, Nagad, Visa and Mastercard via our sandbox payment gateway.",
  },
  {
    id: "returns",
    question: "What is your return policy?",
    answer: "Returns are accepted within 7 days of delivery for eligible items. Refunds are processed to the original payment method.",
  },
  {
    id: "seller",
    question: "How do I start selling with ShopEase?",
    answer: "Sign up, apply from your seller dashboard, and wait for admin approval. Once approved, you can list products and manage orders.",
  },
];

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="space-y-3">
      {FAQ_ITEMS.map((item) => {
        const open = openId === item.id;
        return (
          <div key={item.id} className="rounded-2xl border border-border bg-surface">
            <button type="button" className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left" onClick={() => setOpenId(open ? null : item.id)} aria-expanded={open}>
              <span className="font-semibold">{item.question}</span>
              <ChevronDown className={`size-5 shrink-0 text-text-muted transition-transform ${open ? "rotate-180" : ""}`} />
            </button>
            {open ? <p className="px-5 pb-5 text-sm">{item.answer}</p> : null}
          </div>
        );
      })}
    </div>
  );
}
