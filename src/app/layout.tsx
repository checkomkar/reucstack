import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Analytics } from '@vercel/analytics/next';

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
    default: "ReucStack - Professional Interview Services",
    template: "%s | ReucStack"
  },
  description: "Expert skill-based interviews for better hiring decisions. Technical interviews, soft skills assessment, and role-based evaluations. Trusted by 500+ companies worldwide.",
  keywords: [
    "interview services",
    "technical interviews",
    "hiring solutions",
    "talent assessment",
    "recruitment",
    "soft skills evaluation",
    "professional interviews",
    "hiring process",
    "candidate evaluation",
    "interview outsourcing"
  ],
  authors: [{ name: "ReucStack Team" }],
  creator: "ReucStack",
  publisher: "ReucStack",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://reucstack.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://reucstack.com",
    siteName: "ReucStack",
    title: "ReucStack - Professional Interview Services",
    description: "Expert skill-based interviews for better hiring decisions. Technical interviews, soft skills assessment, and role-based evaluations.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "ReucStack - Professional Interview Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ReucStack - Professional Interview Services",
    description: "Expert skill-based interviews for better hiring decisions. Technical interviews, soft skills assessment, and role-based evaluations.",
    images: ["/images/twitter-image.jpg"],
    creator: "@reucstack",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "ReucStack",
    "description": "Professional interview services for better hiring decisions",
    "url": "https://reucstack.com",
    "logo": "https://reucstack.com/images/logo.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1-555-0123",
      "contactType": "customer service",
      "availableLanguage": "English"
    },
    "sameAs": [
      "https://linkedin.com/company/reucstack",
      "https://twitter.com/reucstack"
    ],
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "US"
    },
    "service": {
      "@type": "Service",
      "name": "Professional Interview Services",
      "description": "Expert skill-based interviews for better hiring decisions",
      "provider": {
        "@type": "Organization",
        "name": "ReucStack"
      }
    }
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        <main className="pt-16">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
