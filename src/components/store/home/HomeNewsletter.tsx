"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { apiFetch } from "@/lib/api/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Reveal } from "@/components/shared/MotionPrimitives";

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
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-linear-to-br from-primary/10 via-surface to-accent/10 p-8 text-center shadow-card sm:p-12">
          <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
            <Mail className="size-6" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Get flash deal alerts first
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-text-muted">
            Weekly price drops on GPUs, laptops, and PC components straight to your inbox.
          </p>
          <form
            className="mx-auto mt-6 flex max-w-md flex-col gap-2 sm:flex-row"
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
              className="h-11 rounded-xl"
            />
            <Button type="submit" disabled={loading} className="h-11 shrink-0 rounded-xl px-6">
              {loading ? "Subscribing…" : "Subscribe"}
            </Button>
          </form>
        </div>
      </Reveal>
    </section>
  );
}
