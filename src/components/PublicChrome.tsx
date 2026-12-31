"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AnalyticsConsent } from "@/components/AnalyticsConsent";
import { Footer } from "@/components/Footer";
import { MagneticButtons } from "@/components/MagneticButtons";
import { Navbar } from "@/components/Navbar";
import { PageTransition } from "@/components/PageTransition";
import { Preloader } from "@/components/Preloader";

import type { SiteSettings } from "@/types/club";

const ADMIN_PREFIX = "/src-vault";

export function PublicChrome({
  children,
  settings,
}: {
  children: ReactNode;
  settings: SiteSettings;
}) {
  const pathname = usePathname();
  const isVault = pathname === ADMIN_PREFIX || pathname.startsWith(`${ADMIN_PREFIX}/`);

  if (isVault) {
    return (
      <>
        <MagneticButtons />
        {children}
      </>
    );
  }

  return (
    <>
      <MagneticButtons />
      <Preloader />
      <Navbar />
      <main className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer settings={settings} />
      <AnalyticsConsent />
    </>
  );
}
