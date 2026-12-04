import type { ReactNode } from "react";
import { AnnouncementBar } from "./AnnouncementBar";
import { Header } from "@/components/store/Header";
import { Footer } from "@/components/store/Footer";
import { MobileNav } from "@/components/store/MobileNav";
import { BackToTop } from "./BackToTop";
import { CookieNotice } from "./CookieNotice";
import { NetworkStatusBanner } from "./NetworkStatusBanner";

export function StoreShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <AnnouncementBar />
      <Header />
      <NetworkStatusBanner />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <MobileNav />
      <BackToTop />
      <CookieNotice />
    </div>
  );
}
