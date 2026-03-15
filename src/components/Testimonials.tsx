"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote: "“Working with IJ Studios completely transformed our brand journey. The process was smooth, transparent, and exceeded our expectations.”",
    author: "Alex Morgan",
    role: "Marketing Director, Samsung"
  },
  {
    quote: "“The level of professionalism and attention to detail really stood out. Everything was delivered on time and beyond scope.”",
    author: "Emma Wilson",
    role: "Creative Lead, Amazon"
  },
  {
    quote: "“Communication was clear from day one. We felt supported throughout the entire journey. Truly a premium experience.”",
    author: "Sophia Carter",
    role: "Founder, Stocky Dodo"
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  return (
    <section className="py-32 px-6 md:px-12 bg-black overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-20">
          <div className="text-[10px] uppercase tracking-[0.3em] text-primary mb-4 flex items-center gap-4">
            <span className="w-8 h-px bg-primary"></span>
            TESTIMONIALS
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-8xl font-black uppercase tracking-tighter">Client Stories</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col bg-[#111] p-8 md:p-12 rounded-[32px] md:rounded-[40px] border border-white/5 hover:border-primary/20 transition-all group"
            >
              <div className="mb-6 md:mb-8">
                <div className="flex gap-1 text-primary">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>
              </div>
              
              <p className="text-lg md:text-2xl font-medium leading-relaxed mb-8 md:mb-12 group-hover:text-white transition-colors text-white/80">
                {t.quote}
              </p>
              
              <div className="mt-auto pt-8 border-t border-white/5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  {t.author[0]}
                </div>
                <div className="flex flex-col">
                  <span className="text-primary font-bold uppercase tracking-widest text-[10px]">
                    {t.author}
                  </span>
                  <span className="text-white/40 text-[10px] uppercase tracking-widest mt-1">
                    {t.role}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
