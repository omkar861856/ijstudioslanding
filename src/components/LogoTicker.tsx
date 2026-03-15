"use client";

import { motion } from "framer-motion";

const brands = [
  "Samsung", "Amazon", "Flipkart", "Pothys", "Rupa", "Vmart", "Stock Dodo", "Poco", "Ritebite Max Protein"
];

export default function LogoTicker() {
  return (
    <div className="py-20 bg-black overflow-hidden border-y border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 mb-12">
        <div className="text-[10px] uppercase tracking-[0.3em] text-primary/50 text-center">Trusted By Industry Leaders</div>
      </div>
      
      <div className="relative flex overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap gap-20 py-4"
          animate={{ x: [0, -1035] }} // Adjust based on content width
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {/* Double the array for seamless loop */}
          {[...brands, ...brands].map((brand, index) => (
            <span
              key={index}
              className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white/20 hover:text-primary transition-colors cursor-default select-none"
            >
              {brand}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
