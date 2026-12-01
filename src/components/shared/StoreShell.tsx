import type { ReactNode } from "react";
import { AnnouncementBar } from "./AnnouncementBar";

export function StoreShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <AnnouncementBar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
    </div>
  );
}
