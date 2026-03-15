"use client";

import { motion } from "framer-motion";
import ReelCarousel from "./ReelCarousel";
import MotionFeed from "./MotionFeed";

export default function Work() {
  return (
    <section id="work" className="py-32 px-6 md:px-12 bg-black">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
            <div className="text-[10px] uppercase tracking-[0.3em] text-primary mb-4 flex items-center gap-4">
            <span className="w-8 h-px bg-primary"></span>
            WORK
          </div>
          <h2 className="text-5xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter mb-8 md:mb-12">Selected Case Studies</h2>
        </motion.div>

        <ReelCarousel />

      </div>
    </section>
  );
}
