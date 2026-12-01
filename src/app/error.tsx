"use client";

import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ reset }: ErrorProps) {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <AlertTriangle className="mx-auto size-12 text-danger" aria-hidden="true" />
      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight">Something went wrong</h1>
      <p className="mt-3 text-text-muted">We hit an unexpected error while loading this page. Please try again.</p>
      <Button className="mt-6" onClick={() => reset()}>
        Try again
      </Button>
    </div>
  );
}
