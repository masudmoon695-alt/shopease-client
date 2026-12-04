import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return <div data-slot="skeleton" className={cn("skeleton-shimmer rounded-md bg-surface-2", className)} />;
}
