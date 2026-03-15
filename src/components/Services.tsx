"use client";

import { motion } from "framer-motion";
import TapEffect from "./TapEffect";

const services = [
  {
    title: "Video Editing",
    description: "High-end commercial and cinematic video editing with a focus on storytelling and rhythm.",
    tags: ["Commercial", "Social", "Documentary"]
  },
  {
    title: "Motion Graphics",
    description: "Dynamic visual elements and animations that bring static designs to life and engage viewers.",
    tags: ["2D/3D", "Title Design", "VFX"]
  },
  {
    title: "Color Grading",
    description: "Cinematic color correction and grading to establish mood and visual consistency across all frames.",
    tags: ["P3 Color", "HDR", "Look Creation"]
  },
  {
    title: "Sound Design",
    description: "Immersive audio landscapes and precise sound mixing to complement the visual experience.",
    tags: ["Mixing", "Foley", "Sound FX"]
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-6 md:px-12 bg-[#080808]">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-[10px] uppercase tracking-[0.3em] text-primary mb-4 flex items-center gap-4">
            <span className="w-8 h-px bg-primary"></span>
            SERVICES
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-8xl font-black uppercase tracking-tighter">Core Expertise</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-1 px-0 md:px-1 bg-white/5 rounded-3xl md:rounded-[40px] overflow-hidden">
          {services.map((service, index) => (
            <TapEffect 
              key={service.title}
              className="bg-black p-8 sm:p-12 md:p-16 flex flex-col justify-between group h-auto min-h-[350px] md:h-[400px]"
            >
              <div>
                <div className="text-[10px] font-black text-white/20 mb-8 uppercase tracking-[0.5em]">0{index + 1}</div>
                <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight group-hover:text-primary transition-colors mb-6">
                  {service.title}
                </h3>
                <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-sm">
                  {service.description}
                </p>
              </div>
              
              <div className="flex gap-2 flex-wrap">
                {service.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-full border border-white/10 text-[10px] uppercase tracking-widest text-white/40 group-hover:border-primary/30 group-hover:text-primary transition-all">
                    {tag}
                  </span>
                ))}
              </div>
            </TapEffect>
          ))}
        </div>
      </div>
    </section>
  );
}
