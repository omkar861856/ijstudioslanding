import type { Metadata } from "next";
import "./globals.css";

// Importing Google Font via Next.js
import { Outfit as OutfitFont } from "next/font/google";

const outfit = OutfitFont({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "IJ STORIES | Premium Video Production & Visual Narratives",
  description: "High-end cinematic video editing, motion graphics, and storytelling studio. Transforming narratives for global brands.",
  keywords: ["video editing", "motion graphics", "commercial video editor", "IJ Stories", "visual narratives"],
  authors: [{ name: "IJ Stories" }],
  openGraph: {
    title: "IJ STORIES | Visual Narratives",
    description: "Redefining visual narratives through motion and rhythm.",
    url: "https://ijstories.in",
    siteName: "IJ Stories",
    locale: "en_IN",
    type: "website",
  },
  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Noida",
    "geo.position": "28.5355;77.3910",
    "ICBM": "28.5355, 77.3910",
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "IJ Stories",
  "image": "https://ijstories.in/logo.png",
  "description": "Premium video editing and motion graphics studio.",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Noida",
    "addressRegion": "UP",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 28.5355,
    "longitude": 77.3910
  },
  "url": "https://ijstories.in",
  "priceRange": "$$$"
};

import Navigation from "@/components/Navigation";
import TapEffect from "@/components/TapEffect";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans" suppressHydrationWarning>
        <TapEffect className="min-h-screen">
          {children}
        </TapEffect>
      </body>
    </html>
  );
}
