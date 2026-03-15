"use client";

import Navigation from "@/components/Navigation";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

export default function PricingPage() {
  return (
    <main className="relative bg-black min-h-screen text-white">
      <Navigation />
      <div className="pt-20">
        <Pricing />
      </div>
      <Footer />
    </main>
  );
}
