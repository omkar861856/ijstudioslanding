"use client";

import { motion } from "framer-motion";


export default function About() {
  return (
    <section id="about" className="py-32 px-6 md:px-12 bg-[#0a0a0a]">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col gap-12">
          {/* Header */}
          <div className="mb-12 md:mb-16">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[10px] uppercase tracking-[0.3em] text-primary mb-4 flex items-center gap-4"
            >
              <span className="w-8 h-[1px] bg-primary"></span>
              ABOUT IJ STUDIOS
            </motion.div>
            <motion.h2 
              className="text-3xl sm:text-4xl md:text-7xl font-black italic max-w-4xl leading-tight"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Trusted by leading brands like Samsung, Amazon, Flipkart, and more.
            </motion.h2>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-8 md:gap-10">
            <motion.p 
              className="text-lg sm:text-xl md:text-2xl font-light text-white/80 leading-relaxed max-w-3xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              At IJ Studios, we transform the way growing brands and global giants show up across modern Media. From motion graphics to commercial editing, our healthy obsession with movement captures the heart of your brand.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-4 sm:gap-6"
            >
              <button className="text-xs sm:text-sm font-bold tracking-widest uppercase border-b border-primary text-primary pb-1 hover:text-white hover:border-white transition-all">
                DOWNLOAD RESUME
              </button>
              <span className="text-[10px] text-white/30 tracking-widest uppercase italic sm:not-italic">[ EST. 2012 ]</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
