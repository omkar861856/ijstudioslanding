"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const images = [
  {
    src: "/landingphotos/625348508_18104733427802736_1090749308640712528_n.webp",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/landingphotos/468333594_18473797480038665_4473156711760818505_n.jpg",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    src: "/landingphotos/530210262_18479886634079012_4513169343081986939_n.jpg",
    className: "md:col-span-1 md:row-span-2",
  },
  {
    src: "/landingphotos/625026739_18253676980289726_4242802029673035493_n.webp",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    src: "/landingphotos/Image-50.jpg",
    className: "md:col-span-1 md:row-span-1",
  },
  {
    src: "/landingphotos/625110048_18084165661944855_1695757680640486118_n.webp",
    className: "md:col-span-1 md:row-span-1",
  },
];

export default function BentoGallery() {
  return (
    <section className="w-full py-20 px-4 md:px-0">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[300px]">
        {images.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ 
              duration: 0.7, 
              delay: index * 0.1,
              ease: [0.21, 1.11, 0.81, 0.99]
            }}
            className={`relative rounded-2xl md:rounded-3xl overflow-hidden group ${item.className}`}
          >
            <Image
              src={item.src}
              alt={`Landing Gallery ${index + 1}`}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
            
            {/* Subtle glow effect on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none ring-1 ring-inset ring-white/30 rounded-2xl md:rounded-3xl" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
