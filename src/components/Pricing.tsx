"use client";

import { motion } from "framer-motion";

const plans = [
  {
    name: "Motion Core",
    price: "$2,999",
    features: ["4-5 Animated Reels", "Motion Graphics Overlay", "Sound Design", "2 Revision Rounds"],
    highlight: false
  },
  {
    name: "Commercial Pro",
    price: "$5,499",
    features: ["Premium Video Editing", "Color Grading", "Visual FX", "Direct Support", "Unlimited Revisions"],
    highlight: true
  },
  {
    name: "Full Studio",
    price: "Custom",
    features: ["End-to-end Production", "Creative Direction", "Multi-platform Strategy", "Ongoing Partnership"],
    highlight: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-32 px-6 md:px-12 bg-[#050505]">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <div className="text-[10px] uppercase tracking-[0.3em] text-primary mb-4 flex items-center gap-4 justify-center">
            <span className="w-8 h-px bg-primary"></span>
            PRICING
            <span className="w-8 h-px bg-primary"></span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-8xl font-black uppercase tracking-tighter">Investment Plans</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`p-8 md:p-10 rounded-3xl border ${plan.highlight ? 'border-primary bg-primary/5' : 'border-white/5 bg-[#111]'} flex flex-col justify-between h-full`}
            >
              <div>
                <h3 className="text-2xl font-bold mb-2 uppercase">{plan.name}</h3>
                <div className="text-4xl font-black text-primary mb-8">{plan.price}</div>
                <ul className="flex flex-col gap-4 mb-12">
                  {plan.features.map(feature => (
                    <li key={feature} className="text-sm text-white/60 flex items-center gap-2">
                       <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                       {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <button className={`w-full py-4 rounded-full font-bold uppercase tracking-widest text-xs transition-all ${plan.highlight ? 'bg-primary text-black hover:bg-white' : 'bg-white text-black hover:bg-primary'}`}>
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
