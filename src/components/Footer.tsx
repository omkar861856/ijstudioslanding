"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="pt-20 pb-10 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto flex flex-col gap-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 items-end">
          <div className="flex flex-col gap-4">
             <div className="text-[10px] uppercase tracking-widest text-white/40 mb-2">Location</div>
             <p className="text-lg font-bold uppercase italic">C-09, Noida</p>
          </div>
          
          <div className="flex flex-col gap-4">
             <div className="text-[10px] uppercase tracking-widest text-white/40 mb-2">Social</div>
             <div className="flex gap-6 text-sm font-bold uppercase tracking-widest">
                <a href="#" className="hover:text-primary transition-colors">Instagram</a>
                <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
             </div>
          </div>

          <div className="sm:col-span-2 flex justify-start lg:justify-end mt-8 sm:mt-0">
            <motion.button 
              onClick={scrollToTop}
              whileHover={{ scale: 1.1 }}
              className="flex items-center gap-4 text-[10px] font-black tracking-[0.4em] uppercase opacity-50 hover:opacity-100 transition-opacity"
            >
              BACK TO TOP
              <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center rotate-[-90deg]">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-white">
                  <path d="M5 12L10 7L15 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </motion.button>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-8 md:gap-16 items-center opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
           {/* Placeholder for SVG Logos from raw.html */}
           <div className="h-10 w-24 bg-white/10 rounded flex items-center justify-center text-[10px] font-black uppercase">Studio</div>
           <div className="h-10 w-24 bg-white/10 rounded flex items-center justify-center text-[10px] font-black uppercase">Motion</div>
           <div className="h-10 w-24 bg-white/10 rounded flex items-center justify-center text-[10px] font-black uppercase">Digital</div>
           <div className="h-10 w-24 bg-white/10 rounded flex items-center justify-center text-[10px] font-black uppercase">Branding</div>
        </div>

        <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-white/20 border-t border-white/5 pt-10">
          <div>©2025 IJ STORIES</div>
          <div className="flex gap-4">
            <span>All rights reserved</span>
            <span>Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
