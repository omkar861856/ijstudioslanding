"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const posts = [
  {
    title: "The Future of Motion Graphics in 2025",
    slug: "the-future-of-motion-graphics-in-2025",
    date: "Mar 10, 2024",
    category: "Insights",
    excerpt: "Exploring how AI and procedural generation are reshaping the way we think about movement and visual storytelling."
  },
  {
    title: "Why Typography is the Heart of your Brand",
    slug: "why-typography-is-the-heart-of-your-brand",
    date: "Feb 28, 2024",
    category: "Design",
    excerpt: "Choosing the right typeface isn't just about legibility; it's about setting the emotional tone of your entire brand."
  }
];

export default function Blog() {
  return (
    <section id="blog" className="py-32 px-6 md:px-12 bg-black border-t border-white/5">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-16 flex justify-between items-end"
        >
          <div>
            <div className="text-[10px] uppercase tracking-[0.3em] text-primary mb-4 flex items-center gap-4">
              <span className="w-8 h-px bg-primary"></span>
              JOURNAL
            </div>
            <h2 className="text-5xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter">Insights</h2>
          </div>
          <Link 
            href="/blog"
            className="text-xs font-bold tracking-widest uppercase border-b border-primary text-primary pb-1 hover:text-white hover:border-white transition-all hidden lg:block"
          >
            VIEW ALL POSTS
          </Link>
        </motion.div>

        <div className="flex flex-col">
          {posts.map((post, index) => (
            <motion.a
              key={post.title}
              href={`/blog/${post.slug}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group border-b border-white/10 py-8 md:py-12 flex flex-col md:flex-row justify-between items-start md:items-center cursor-pointer hover:px-4 md:hover:px-8 transition-all duration-500 gap-6 md:gap-12"
            >
              <div className="flex flex-col gap-2 md:gap-4 flex-1">
                <div className="text-[10px] uppercase tracking-widest text-primary/60">{post.category} / {post.date}</div>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold uppercase group-hover:text-primary transition-colors leading-tight">{post.title}</h3>
                <p className="text-sm text-white/40 max-w-xl group-hover:text-white/60 transition-colors line-clamp-2 md:line-clamp-none">{post.excerpt}</p>
              </div>
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all shrink-0 self-end md:self-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
