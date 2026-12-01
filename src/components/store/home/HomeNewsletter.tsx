"use client";

import { useState } from "react";
import { apiFetch } from "@/lib/api/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export function HomeNewsletter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const subscribe = async () => {
    if (!email.trim()) {
      toast.error("Enter your email to subscribe");
      return;
    }
    setLoading(true);
    try {
      await apiFetch("/newsletter/subscribe", { method: "POST", body: { email } });
      toast.success("Subscribed! Watch your inbox for deals.");
      setEmail("");
    } catch (error) {
      const message = (error as { message?: string })?.message ?? "Subscription failed.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-gradient-to-r from-primary/10 via-surface to-accent/10 p-8 text-center sm:p-12">
        <h2 className="font-display text-3xl font-bold tracking-tight">Get deal alerts in your inbox</h2>
        <p className="mx-auto mt-2 max-w-md text-text-muted">Subscribe for flash deals and new arrivals straight to your inbox.</p>
        <form
          className="mx-auto mt-6 flex max-w-md gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            void subscribe();
          }}
        >
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-label="Email for newsletter"
            className="rounded-full"
          />
          <Button type="submit" disabled={loading}>
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
}
