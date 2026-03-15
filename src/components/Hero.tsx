"use client";

import { motion } from "framer-motion";
import BentoGallery from "./BentoGallery";
import MotionFeed from "./MotionFeed";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-40 pb-20 px-6 md:px-12 bg-black overflow-hidden">
      <div className="max-w-[1400px] mx-auto z-10 flex flex-col gap-20">
        
        {/* Brand Header */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full"
        >
          <h1 className="text-[18vw] md:text-[14vw] font-black italic tracking-tighter leading-[0.75] uppercase text-white">
            IJ STORIES
          </h1>
        </motion.div>

        {/* Dynamic Content Grid */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          
          {/* Bento Gallery (Main Visual) */}
          <div className="lg:col-span-8 w-full">
            <BentoGallery />
          </div>

          {/* Side Info & Motion Feed */}
          <div className="lg:col-span-4 flex flex-col gap-16 lg:sticky lg:top-40">
            <motion.div 
              className="flex flex-col gap-8"
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <div className="flex flex-col gap-4">
                <div className="text-[10px] uppercase tracking-[0.2em] text-primary">Noida, India / Global</div>
                <p className="text-2xl font-light leading-snug">
                  Strategic brand consultancy <br />
                  <span className="text-primary/70 italic">crafting the visual heartbeat representing the world.</span>
                </p>
              </div>
              
              <div className="flex gap-4 items-center opacity-30">
                <span className="w-12 h-[1px] bg-white"></span>
                <span className="text-[10px] uppercase tracking-widest italic">©2025 DESIGN STUDIO</span>
              </div>
            </motion.div>

            <motion.div 
              className="w-full aspect-[4/5] lg:aspect-auto"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
            >
              <div className="h-full">
                <MotionFeed />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      
      {/* Background decorative element */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/3 blur-[150px] rounded-full -z-10"
      />
    </section>
  );
}
