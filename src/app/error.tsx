"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const isDev = process.env.NODE_ENV === "development";

  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <AlertTriangle className="mx-auto size-12 text-danger" aria-hidden="true" />
      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight">Something went wrong</h1>
      <p className="mt-3 text-text-muted">We hit an unexpected error while loading this page. Please try again.</p>
      {isDev ? (
        <div className="mt-4 rounded-xl border border-danger/30 bg-danger/10 p-4 text-left text-xs font-mono text-danger">
          <p className="font-semibold">Error: {error.message}</p>
          {error.digest ? <p className="mt-1">Digest: {error.digest}</p> : null}
        </div>
      ) : null}
      <Button className="mt-6" onClick={() => reset()}>
        Try again
      </Button>
    </div>
  );
}
