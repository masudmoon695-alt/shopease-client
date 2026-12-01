import type { ReactNode } from "react";

interface StaticPageProps {
  eyebrow?: string;
  title: string;
  children: ReactNode;
}

export function StaticPage({ eyebrow, title, children }: StaticPageProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      {eyebrow ? <p className="text-xs font-bold uppercase tracking-widest text-primary">{eyebrow}</p> : null}
      <h1 className="mt-2 font-display text-4xl font-bold tracking-tight">{title}</h1>
      <div className="mt-8 space-y-5 text-text-muted">{children}</div>
    </div>
  );
}
