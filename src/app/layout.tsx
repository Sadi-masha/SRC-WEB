import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono, Outfit } from "next/font/google";
import { PublicChrome } from "@/components/PublicChrome";
import { liveClubData } from "@/lib/supabase/queries";
import "./globals.css";

export const dynamic = "force-dynamic";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Sylhet Robotics Club — Precision Lab",
    template: "%s | Sylhet Robotics Club",
  },
  description:
    "Independent, unpaid robotics, AI, and STEM engineering collective representing Sylhet & Bangladesh on national and international stages.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await liveClubData.getSiteSettings();
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-surface text-foreground">
        <Script
          id="src-preloader-skip"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('src_preloader_seen')==='1'){document.documentElement.classList.add('preloader-skip');}}catch(e){}",
          }}
        />
        <PublicChrome settings={settings}>{children}</PublicChrome>
      </body>
    </html>
  );
}
