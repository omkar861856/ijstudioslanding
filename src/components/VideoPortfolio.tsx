"use client";

import { motion } from "framer-motion";
import ThreeDAxisCarousel from "./ThreeDAxisCarousel";

const portfolioVideos = [
  { mediaType: "video" as const, src: "/verticalvideoediting/Video-454.mp4" },
  { mediaType: "video" as const, src: "/verticalvideoediting/Video-489.mp4" },
  { mediaType: "video" as const, src: "/verticalvideoediting/Video-64.mp4" },
  { mediaType: "video" as const, src: "/verticalvideoediting/Video-692.mp4" },
  { mediaType: "video" as const, src: "/verticalvideoediting/Video-824.mp4" },
];

export default function VideoPortfolio() {
  return (
    <section id="work" className="py-32 bg-[#050505] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-[10px] uppercase tracking-[0.3em] text-primary mb-4 flex items-center gap-4">
            <span className="w-8 h-px bg-primary"></span>
            PORTFOLIO
          </div>
          <h2 className="text-4xl md:text-8xl font-black uppercase tracking-tighter leading-tight">
            Vertical <br />
            <span className="text-primary italic">Narratives</span>
          </h2>
        </motion.div>
      </div>

      <div className="w-full">
        <ThreeDAxisCarousel 
          media={portfolioVideos} 
          aspectRatio="9:16"
          autoPlay={true}
        />
      </div>
    </section>
  );
}
