"use client";

import { motion } from "framer-motion";
import TextVideoMask from "./TextVideoMask";
import MotionFeed from "./MotionFeed";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-6 md:px-12 py-32 md:py-20 overflow-hidden bg-black">
      <div className="max-w-[1400px] w-full z-10 grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        
        <div className="lg:col-span-8 flex flex-col gap-12">
          <motion.div 
            className="w-full h-[15vh] sm:h-[20vh] md:h-[30vh]"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="scale-100 sm:scale-110 md:scale-125 origin-left">
              <TextVideoMask text="IJ STUDIOS" fontSize="12vw" />
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-end">
            <motion.div 
              className="flex flex-col gap-6 md:gap-8"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <p className="text-xl sm:text-2xl md:text-3xl font-light leading-snug max-w-xl">
                Strategic brand consultancy <br />
                <span className="text-primary/70 italic text-lg sm:text-2xl">crafting the visual heartbeat representing the world.</span>
              </p>
              
              <div className="flex gap-4 items-center">
                <span className="w-12 h-[1px] bg-white/30"></span>
                <span className="text-[10px] uppercase tracking-widest text-white/50 italic">©2025 DESIGN STUDIO</span>
              </div>
            </motion.div>

            <motion.div 
              className="flex flex-col items-start text-left"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <div className="text-[10px] uppercase tracking-[0.2em] mb-2 text-primary">Noida, India</div>
              <div className="h-[1px] w-32 bg-primary/30 mb-6 md:mb-8 self-start"></div>
              <p className="text-[12px] uppercase tracking-widest leading-loose max-w-xs text-white/60">
                Transforming how brands express themselves across modern media.
              </p>
            </motion.div>
          </div>
        </div>

        <motion.div 
          className="lg:col-span-4 flex justify-center lg:justify-end mt-12 lg:mt-0"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <div className="scale-90 sm:scale-100 lg:scale-90 origin-center lg:origin-right">
            <MotionFeed />
          </div>
        </motion.div>
      </div>
      
      {/* Background decorative element */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary/3 blur-[150px] rounded-full -z-10"
      />
    </section>
  );
}
