"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const videos = [
  {
    src: "/motionworkvideos/Video-158.mp4",
    title: "Cinematic Narrative",
    category: "Commercial"
  },
  {
    src: "/motionworkvideos/Video-686.mp4",
    title: "Dynamic Motion",
    category: "Brand Film"
  },
  {
    src: "/motionworkvideos/Video-895.mp4",
    title: "Vibrant Energy",
    category: "Music Video"
  },
  {
    src: "/motionworkvideos/Video-978.mp4",
    title: "Digital Rhythm",
    category: "Social Content"
  }
];

export default function MotionFeed() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const handleScroll = useCallback(() => {
    if (!containerRef.current) return;
    const { scrollTop, clientHeight } = containerRef.current;
    const index = Math.round(scrollTop / clientHeight);
    if (index !== currentIndex) {
      setCurrentIndex(index);
    }
  }, [currentIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll);
      return () => container.removeEventListener("scroll", handleScroll);
    }
  }, [handleScroll]);

  useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (video) {
        if (index === currentIndex) {
          video.play().catch(() => {});
        } else {
          video.pause();
          video.currentTime = 0;
        }
      }
    });
  }, [currentIndex]);

  const scrollToNext = useCallback(() => {
    if (!containerRef.current) return;
    const nextIndex = (currentIndex + 1) % videos.length;
    containerRef.current.scrollTo({
      top: nextIndex * containerRef.current.clientHeight,
      behavior: "smooth"
    });
  }, [currentIndex]);

  return (
    <div className="relative h-[80vh] w-full max-w-[500px] mx-auto bg-black rounded-[40px] overflow-hidden border border-white/10 shadow-2xl">
      <div 
        ref={containerRef}
        className="h-full overflow-y-scroll snap-y snap-mandatory scrollbar-none"
      >
        {videos.map((video, index) => (
          <div 
            key={index} 
            className="h-full w-full snap-start relative flex items-center justify-center bg-[#050505]"
          >
            <video
              ref={(el) => { videoRefs.current[index] = el; }}
              src={video.src}
              className="h-full w-full object-cover"
              onEnded={scrollToNext}
              muted
              playsInline
            />
            
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
            
            <div className="absolute bottom-10 left-8 right-8 text-white">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={currentIndex === index ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-[10px] uppercase tracking-[0.3em] text-primary mb-2">
                  {video.category}
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tighter">
                  {video.title}
                </h3>
              </motion.div>
            </div>

            <div className="absolute right-6 bottom-20 flex flex-col gap-8 items-center">
              <div className="flex flex-col items-center gap-1">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md">
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                     <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                   </svg>
                </div>
                <span className="text-[10px] font-bold">12.4K</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md">
                   <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                     <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                   </svg>
                </div>
                <span className="text-[10px] font-bold">458</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col gap-2">
        {videos.map((_, i) => (
          <div 
            key={i} 
            className={`w-1 h-8 rounded-full transition-all duration-300 ${currentIndex === i ? 'bg-primary h-12' : 'bg-white/20'}`}
          />
        ))}
      </div>
    </div>
  );
}
