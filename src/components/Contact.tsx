"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 bg-black">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-[10px] uppercase tracking-[0.3em] text-primary mb-8 flex items-center gap-4">
              <span className="w-8 h-px bg-primary"></span>
              GET IN TOUCH
            </div>
            <h2 className="text-5xl sm:text-7xl md:text-9xl font-black uppercase tracking-tighter mb-8 md:mb-12">
              Let's <br />
              <span className="text-primary italic">Connect</span>
            </h2>
            
            <div className="flex flex-col gap-6">
              <p className="text-xl md:text-2xl text-white/60 font-light max-w-md">
                Have a project in mind? We'd love to help you bring your vision to life with rhythm and motion.
              </p>
              
              <div className="mt-12 flex flex-col gap-4">
                <a 
                  href="mailto:hello@ijstories.in" 
                  className="text-2xl md:text-4xl font-bold uppercase hover:text-primary transition-colors inline-block"
                >
                  hello@ijstories.in
                </a>
                <div className="text-[10px] uppercase tracking-widest text-white/30">Noida, India / Noida (IST)</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#111] p-8 md:p-12 rounded-[32px] md:rounded-[40px] border border-white/5 mt-12 lg:mt-0"
          >
            <form className="flex flex-col gap-8 md:gap-12">
              <div className="group border-b border-white/10 pb-4 focus-within:border-primary transition-colors">
                <label className="text-[10px] uppercase tracking-widest text-white/30 block mb-2">Name</label>
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full bg-transparent border-none text-2xl font-bold placeholder:text-white/10 focus:outline-none"
                />
              </div>

              <div className="group border-b border-white/10 pb-4 focus-within:border-primary transition-colors">
                <label className="text-[10px] uppercase tracking-widest text-white/30 block mb-2">Email</label>
                <input 
                  type="email" 
                  placeholder="hello@example.com" 
                  className="w-full bg-transparent border-none text-2xl font-bold placeholder:text-white/10 focus:outline-none"
                />
              </div>

              <div className="group border-b border-white/10 pb-4 focus-within:border-primary transition-colors">
                <label className="text-[10px] uppercase tracking-widest text-white/30 block mb-2">Project Brief</label>
                <textarea 
                  rows={4}
                  placeholder="Tell us about your project..." 
                  className="w-full bg-transparent border-none text-xl font-medium placeholder:text-white/10 focus:outline-none resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-6 bg-primary text-black font-black uppercase tracking-widest rounded-full hover:bg-white transition-all"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
