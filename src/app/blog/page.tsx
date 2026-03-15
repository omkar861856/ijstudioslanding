"use client";

import Navigation from "@/components/Navigation";
import Blog from "@/components/Blog";
import Footer from "@/components/Footer";

export default function BlogPage() {
  return (
    <main className="relative bg-black min-h-screen text-white">
      <Navigation />
      <div className="pt-20">
        <Blog />
      </div>
      <Footer />
    </main>
  );
}
