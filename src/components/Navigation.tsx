"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DigitalTime from "./DigitalTime";
import FeaturedReel from "./FeaturedReel";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 md:px-12 md:py-10 flex justify-between items-start mix-blend-difference">
      <div className="flex flex-col gap-2">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4"
        >
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
            <svg
              width="24"
              height="24"
              viewBox="0 0 110 110"
              fill="none"
              className="text-black"
            >
              <path
                d="M55 110C85.3757 110 110 85.3757 110 55C110 24.6243 85.3757 0 55 0C24.6243 0 0 24.6243 0 55C0 85.3757 24.6243 110 55 110Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <span className="text-2xl font-black tracking-tighter uppercase italic">IJ Studios</span>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-[10px] text-white/50 uppercase tracking-widest pl-16 hidden sm:block"
        >
          Noida (IST) / <DigitalTime />
        </motion.div>
      </div>

      <div className="flex items-center gap-4 md:gap-8">
        <div className="hidden lg:flex items-center gap-8 uppercase text-[12px] font-bold tracking-widest">
          <FeaturedReel />
          <motion.a 
            href="/#services" 
            whileHover={{ y: -2 }}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            ( SERVICES )
          </motion.a>
          <motion.a 
            href="/#work" 
            whileHover={{ y: -2 }}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            ( WORK )
          </motion.a>
          <motion.a 
            href="/#pricing" 
            whileHover={{ y: -2 }}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            ( PRICING )
          </motion.a>
          <motion.a 
            href="/#blog" 
            whileHover={{ y: -2 }}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            ( BLOG )
          </motion.a>
          <motion.a
            href="/#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 border border-white/20 rounded-full hover:bg-white hover:text-black transition-all flex items-center justify-center text-[10px]"
          >
            CONTACT
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 z-50 bg-white/5 rounded-full"
        >
          <motion.span 
            animate={isOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
            className="w-5 h-[1.5px] bg-white block" 
          />
          <motion.span 
            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
            className="w-5 h-[1.5px] bg-white block" 
          />
          <motion.span 
            animate={isOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
            className="w-5 h-[1.5px] bg-white block" 
          />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-0 left-0 w-full bg-[#050505] p-6 pt-32 flex flex-col gap-8 border-b border-white/10 lg:hidden shadow-2xl"
          >
            {[
              { label: "SERVICES", href: "/#services" },
              { label: "WORK", href: "/#work" },
              { label: "PRICING", href: "/#pricing" },
              { label: "BLOG", href: "/#blog" },
              { label: "CONTACT", href: "/#contact" },
            ].map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-4xl font-black italic uppercase tracking-tighter hover:text-primary transition-colors"
                whileTap={{ scale: 0.95 }}
              >
                {link.label}
              </motion.a>
            ))}
            <div className="mt-8 pt-8 border-t border-white/5 flex justify-between items-center text-[10px] uppercase tracking-widest text-white/30">
               <div>Noida, India / Noida (IST)</div>
               <DigitalTime />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
