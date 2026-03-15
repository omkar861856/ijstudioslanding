"use client";

import { useState, useEffect, useRef, startTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";

const brands = [
  "Samsung", "Amazon", "Flipkart", "Pothys", "Rupa", "Vmart", "Stock Dodo", "Poco", "Ritebite Max Protein"
];

export default function ClientCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      startTransition(() => {
        setCurrentIndex((prev) => (prev + 1) % brands.length);
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full py-20 bg-black border-y border-white/5 overflow-hidden flex items-center justify-center relative">
      <div className="absolute inset-0 bg-linear-to-r from-black via-transparent to-black z-10 pointer-events-none" />
      
      <div className="max-w-[1400px] w-full px-6 md:px-12 flex flex-col items-center gap-12">
        <div className="text-[10px] uppercase tracking-[0.4em] text-white/30">Trusted by Global Leaders</div>
        
        <div className="relative h-12 sm:h-20 w-full flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, filter: "blur(10px)", scale: 0.9, y: 10 }}
              animate={{ opacity: 1, filter: "blur(0px)", scale: 1, y: 0 }}
              exit={{ opacity: 0, filter: "blur(10px)", scale: 0.9, y: -10 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="text-2xl sm:text-4xl md:text-7xl font-black uppercase tracking-tighter text-white"
            >
              {brands[currentIndex]}
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="flex gap-2">
          {brands.map((_, i) => (
            <div 
              key={i} 
              className={`h-[2px] rounded-full transition-all duration-500 ${currentIndex === i ? 'w-8 bg-primary' : 'w-2 bg-white/10'}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
