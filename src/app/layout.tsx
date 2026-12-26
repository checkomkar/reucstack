import type { Metadata, Viewport } from "next";
import { Anek_Latin } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/JsonLd";
import Tracking from "@/components/analytics/Tracking";
import Motion from "@/components/motion/Motion";
import { organizationSchema } from "@/lib/schema";
import { site } from "@/lib/site";

// One variable family does everything: wide for headlines, normal width for reading.
const anek = Anek_Latin({ variable: "--font-anek", subsets: ["latin", "latin-ext"], axes: ["wdth"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Interview outsourcing for hiring teams | ReucStack", template: "%s | ReucStack" },
  description: site.description,
  applicationName: site.name,
  // Ownership tags for Google Search Console and Bing Webmaster Tools.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

export const viewport: Viewport = { themeColor: "#f8fbff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={anek.variable}>
      <body>
        <JsonLd data={organizationSchema} />
        <a href="#main" className="skip">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
        <Tracking />
        <Analytics />
      </body>
    </html>
  );
}
