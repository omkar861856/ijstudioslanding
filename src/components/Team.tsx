"use client";

import { motion } from "framer-motion";

const team = [
  {
    name: "Ishan Jain",
    role: "Founder & Creative Director",
    image: "/team/ishan.jpg",
  },
  {
    name: "Raghav Kaushik",
    role: "Creative Strategist",
    image: "/team/raghav.jpg",
  },
  {
    name: "Rahul Rawat",
    role: "Lead Editor",
    image: "/team/rahul.jpg",
  }
];

export default function Team() {
  return (
    <section id="team" className="py-32 px-6 md:px-12 bg-black">
      <div className="max-w-[1400px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-24"
        >
          <div className="text-[10px] uppercase tracking-[0.3em] text-primary mb-4 flex items-center gap-4">
            <span className="w-8 h-px bg-primary"></span>
            OUR TEAM
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-8xl font-black uppercase tracking-tighter">The Visionaries</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="aspect-[4/5] bg-zinc-900 rounded-3xl overflow-hidden mb-6 relative">
                {/* Placeholder image effect */}
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center text-white/5 text-8xl font-black italic select-none">
                  {member.name.split(' ')[0][0]}
                  {member.name.split(' ')[1][0]}
                </div>
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tight group-hover:text-primary transition-colors">
                {member.name}
              </h3>
              <p className="text-white/40 uppercase text-[10px] tracking-widest mt-2">
                {member.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
