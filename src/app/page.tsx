import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ClientCarousel from "@/components/ClientCarousel";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import VideoPortfolio from "@/components/VideoPortfolio";
import Blog from "@/components/Blog";
import Mission from "@/components/Mission";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative bg-black min-h-screen text-white">
      <Navigation />
      <Hero />
      <About />
      <ClientCarousel />
      <Services />
      <Work />
      <Pricing />
      <Testimonials />
      <VideoPortfolio />
      <Blog />
      <Mission />
      <Contact />
      <Footer />
    </main>
  );
}
