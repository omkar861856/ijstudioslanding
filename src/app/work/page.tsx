"use client";

import Navigation from "@/components/Navigation";
import Work from "@/components/Work";
import Footer from "@/components/Footer";

export default function WorkPage() {
  return (
    <main className="relative bg-black min-h-screen text-white">
      <Navigation />
      <div className="pt-20">
        <Work />
      </div>
      <Footer />
    </main>
  );
}
