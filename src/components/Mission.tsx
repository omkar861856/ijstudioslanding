"use client";

import { motion } from "framer-motion";

export default function Mission() {
  return (
    <section className="py-20 md:py-40 px-6 md:px-12 bg-white text-black overflow-hidden">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col gap-6 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] uppercase font-bold tracking-[0.3em] flex items-center gap-4"
          >
            <span className="w-8 h-[2px] bg-black"></span>
            [ MY MISSION ]
          </motion.div>
        </div>
        
        <div className="relative">
          <motion.h3 
            className="text-3xl sm:text-5xl md:text-8xl font-black uppercase tracking-tighter leading-tight md:leading-none max-w-5xl relative z-10"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Transforming how <span className="text-outline text-black/20 italic font-light lowercase">brands</span> express themselves across <span className="bg-primary px-4 py-1 sm:py-2 rotate-2 inline-block">modern</span> media.
          </motion.h3>
        </div>
      </div>
    </section>
  );
}
