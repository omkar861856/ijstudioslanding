"use client";

import { useParams } from "next/navigation";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import TableOfContents from "@/components/TableOfContents";
import { motion } from "framer-motion";

const mockPosts = {
  "the-future-of-motion-graphics-in-2025": {
    title: "The Future of Motion Graphics in 2025",
    date: "Mar 10, 2024",
    category: "Insights",
    content: `
      <h2>The Procedural Revolution</h2>
      <p>As we head into 2025, the convergence of AI and procedural systems is fundamentally altering how motion designers approach their craft. No longer tethered to manually keyframing every curve, artists are now orchestrating systems that respond to music, data, and user interaction in real-time.</p>
      
      <h3>AI as a Creative Partner</h3>
      <p>The role of AI in motion design has shifted from a novelty to a necessity. Whether it's for generative textures or predictive animation curves, AI is allowing studios like IJ Studios to push the boundaries of what's possible in a fraction of the time.</p>
      
      <h2>Rhythm and Emotion</h2>
      <p>Despite the technological leaps, the core of motion remains the same: emotion. The rhythm of a cut, the tension in an ease, and the harmony of color still define the success of a brand film.</p>
    `
  },
  "why-typography-is-the-heart-of-your-brand": {
    title: "Why Typography is the Heart of your Brand",
    date: "Feb 28, 2024",
    category: "Design",
    content: `
      <h2>Beyond Legibility</h2>
      <p>Typography is often mistaken as a purely functional choice. In reality, it is the visual voice of your brand. The weight of a stroke or the width of a character can convey authority, playfulness, or luxury without a single word being spoken.</p>
      
      <h3>The Emotional Signature</h3>
      <p>At IJ Studios, we treat typography as a living element. In motion work, how a word enters the frame—its pace, its trajectory—is as important as the typeface itself.</p>
      
      <h2>Consistency Across Media</h2>
      <p>With brands showing up on everything from 4K displays to smartwatches, maintaining a consistent typographic identity is a technical and creative challenge that defines modern design.</p>
    `
  }
};

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const post = mockPosts[slug as keyof typeof mockPosts];

  if (!post) {
    return (
      <main className="bg-black min-h-screen text-white flex items-center justify-center">
        <h1 className="text-4xl">Post not found</h1>
      </main>
    );
  }

  return (
    <main className="relative bg-black min-h-screen text-white">
      <Navigation />
      
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-40 pb-32">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="text-[10px] uppercase tracking-[0.3em] text-primary mb-4">
             {post.category} / {post.date}
          </div>
          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter max-w-4xl">
            {post.title}
          </h1>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-20">
          <div className="lg:col-span-8">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="prose prose-invert prose-lg max-w-none 
                prose-h2:text-4xl prose-h2:font-black prose-h2:uppercase prose-h2:tracking-tighter prose-h2:mt-16 prose-h2:mb-8
                prose-h3:text-2xl prose-h3:font-bold prose-h3:uppercase prose-h3:tracking-tight prose-h3:mt-12 prose-h3:mb-6
                prose-p:text-white/60 prose-p:leading-relaxed prose-p:mb-8"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
          
          <div className="lg:col-span-4 relative">
            <TableOfContents />
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
