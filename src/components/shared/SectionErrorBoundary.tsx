"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertCircle, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  children: ReactNode;
  title?: string;
}

interface State {
  hasError: boolean;
}

export class SectionErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("SectionErrorBoundary caught error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-6 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-danger/10 text-danger">
                <AlertCircle className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-sm font-semibold">
                  {this.props.title ?? "This section could not be loaded"}
                </p>
                <p className="text-xs text-text-muted">Please try refreshing this section.</p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => this.setState({ hasError: false })}
            >
              <RotateCw className="size-3.5" /> Retry
            </Button>
          </div>
        </section>
      );
    }
    return this.props.children;
  }
}
