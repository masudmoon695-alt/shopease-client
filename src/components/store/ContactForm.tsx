"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Send } from "lucide-react";
import { apiFetch } from "@/lib/api/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const { data: config, isPending } = useQuery({
    queryKey: ["config"],
    queryFn: () => apiFetch<Record<string, unknown>>("/config"),
  });

  const contactEnabled = !isPending && Boolean(config?.contact);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      toast.error("Please write a message first.");
      return;
    }
    setSubmitting(true);
    try {
      await apiFetch("/contact", {
        method: "POST",
        body: { name, email, message },
      });
      toast.success("Message sent. We will reply within 24 hours.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      toast.error("Could not send your message right now. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!contactEnabled) {
    return <p className="text-sm text-text-muted">Contact messaging is temporarily unavailable.</p>;
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">Name</label>
          <Input id="contact-name" value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">Email</label>
          <Input id="contact-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">Message</label>
        <Textarea id="contact-message" value={message} onChange={(e) => setMessage(e.target.value)} required rows={5} />
      </div>
      <Button type="submit" disabled={submitting}>
        <Send className="size-4" /> {submitting ? "Sending..." : "Send message"}
      </Button>
    </form>
  );
}
