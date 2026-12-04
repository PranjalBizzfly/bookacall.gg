import { PageTools } from "@/components/page-tools";
import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { Footer, Navbar } from "@/components/chrome";
import { JsonLd } from "@/components/sections";
import { SITE_URL } from "@/content";
import "./globals.css";
import { Effects } from "@/components/motion";
import { SalesforgeTracking } from "@/lib/salesforge/tracking";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "BookACall.gg | Paid Consultation Booking", template: "%s | BookACall.gg" },
};

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

const themeScript = `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only">Skip To Content</a>
        <Effects />
        <SalesforgeTracking />
        <PageTools />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={{ "@context": "https://schema.org", "@type": "Organization", name: "BookACall.gg", url: SITE_URL }} />
      </body>
    </html>
  );
}
