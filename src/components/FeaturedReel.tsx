"use client";

import { motion } from "framer-motion";

export default function FeaturedReel() {
  return (
    <motion.a 
      href="https://www.instagram.com/reel/DNOGjKDzshv/"
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-primary/50 transition-all px-4 py-2 rounded-full cursor-pointer overflow-hidden backdrop-blur-md"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="relative w-8 h-8 rounded-full overflow-hidden border border-primary/30 shrink-0">
        <div className="absolute inset-0 bg-primary opacity-20 animate-pulse"></div>
        <svg viewBox="0 0 24 24" fill="none" className="absolute inset-0 m-auto w-4 h-4 text-primary">
          <path d="M7 6V18L17 12L7 6Z" fill="currentColor" />
        </svg>
      </div>

      <div className="flex flex-col">
        <span className="text-[10px] uppercase tracking-widest text-primary font-bold">Featured Reel</span>
        <span className="text-[8px] uppercase tracking-widest text-white/40 group-hover:text-white transition-colors">Watch Now</span>
      </div>

      {/* Decorative shine effect */}
      <motion.div 
        className="absolute inset-0 w-1/2 h-full bg-linear-to-r from-transparent via-white/10 to-transparent -skew-x-12 translate-x-[-150%]"
        animate={{ translateX: ["150%", "-150%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
      />
    </motion.a>
  );
}
