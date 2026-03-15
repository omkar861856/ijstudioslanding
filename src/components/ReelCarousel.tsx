"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Reel {
  image: {
    src: string;
    alt: string;
  };
  date: string;
  title: string;
  description: string;
}

const defaultReels: Reel[] = [
  {
    image: { src: "/reel-carousel/Light trails are one of the best ways to add very good light play to your urban night photograp.webp", alt: "Light Trails" },
    date: "2024-03-10",
    title: "Urban Light Play",
    description: "Capturing the energy of the city through long exposure light trails."
  },
  {
    image: { src: "/reel-carousel/This Post was tough… selecting pictures was a task in this post. I loved every single photo that.jpg", alt: "Street Photography" },
    date: "2024-03-12",
    title: "Street Soul",
    description: "Finding the hidden stories in the everyday hustle of urban life."
  },
  {
    image: { src: "/reel-carousel/Unapologetic and flashy, living that rapper life in the neon-lit night store. Flexing in the mo.webp", alt: "Neon Life" },
    date: "2024-03-15",
    title: "Neon Nights",
    description: "Living loud and flashy under the glow of the metropolitan neon lights."
  },
  {
    image: { src: "/reel-carousel/get.webp", alt: "Minimalism" },
    date: "2024-03-18",
    title: "Clean Lines",
    description: "Discovering the beauty in simplicity and architectural precision."
  }
];

export default function ReelCarousel() {
  const [currentReel, setCurrentReel] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const progressRef = useRef<NodeJS.Timeout | null>(null);

  const autoPlaySpeed = 5000;

  const startProgress = () => {
    if (progressRef.current) clearInterval(progressRef.current);
    progressRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          nextReel();
          return 0;
        }
        return prev + 1;
      });
    }, autoPlaySpeed / 100);
  };

  const stopProgress = () => {
    if (progressRef.current) {
      clearInterval(progressRef.current);
      progressRef.current = null;
    }
  };

  const nextReel = () => {
    setCurrentReel((prev) => (prev + 1) % defaultReels.length);
    setProgress(0);
  };

  const prevReel = () => {
    setCurrentReel((prev) => (prev - 1 + defaultReels.length) % defaultReels.length);
    setProgress(0);
  };

  useEffect(() => {
    if (isPlaying) {
      startProgress();
    } else {
      stopProgress();
    }
    return () => stopProgress();
  }, [isPlaying, currentReel]);

  return (
    <div className="relative w-full aspect-video md:aspect-21/9 rounded-3xl overflow-hidden bg-zinc-900 shadow-2xl group">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentReel}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute inset-0"
        >
          <img
            src={defaultReels[currentReel].image.src}
            alt={defaultReels[currentReel].image.alt}
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Progress Bars */}
      <div className="absolute top-6 left-6 right-6 flex gap-2 z-20">
        {defaultReels.map((_, index) => (
          <div
            key={index}
            className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden cursor-pointer"
            onClick={() => {
              setCurrentReel(index);
              setProgress(0);
            }}
          >
            <motion.div
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ 
                width: index === currentReel ? `${progress}%` : index < currentReel ? "100%" : "0%" 
              }}
              transition={{ duration: 0.1, ease: "linear" }}
            />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentReel}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-3xl"
          >
            <div className="text-[10px] uppercase tracking-[0.3em] text-primary mb-4" suppressHydrationWarning>
              {new Date(defaultReels[currentReel].date).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric"
              })}
            </div>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-4">
              {defaultReels[currentReel].title}
            </h2>
            <p className="text-sm md:text-lg text-white/70 font-light leading-relaxed">
              {defaultReels[currentReel].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="absolute bottom-8 right-8 flex gap-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={prevReel}
          className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all"
        >
          ←
        </button>
        <button
          onClick={nextReel}
          className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all"
        >
          →
        </button>
      </div>
    </div>
  );
}
