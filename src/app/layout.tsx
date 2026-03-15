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
  title: "IJ Studios | Premium Video Editing & Motion Graphics in Noida",
  description: "High-end cinematic video editing, motion graphics, and color grading studio based in Noida, India. Transforming narratives for global brands like Samsung and Amazon.",
  keywords: ["video editing noida", "motion graphics india", "commercial video editor", "IJ Studios", "cinematic editing services"],
  authors: [{ name: "IJ Studios" }],
  openGraph: {
    title: "IJ Studios | Premium Video Production",
    description: "Redefining visual narratives through motion and rhythm. Located in Noida.",
    url: "https://ijstudios.in",
    siteName: "IJ Studios",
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
  "name": "IJ Studios",
  "image": "https://ijstudios.in/logo.png",
  "description": "Premium video editing and motion graphics studio in Noida.",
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
  "url": "https://ijstudios.in",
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
