import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section id="hero" className="pt-48 pb-32 px-6 text-center max-w-6xl mx-auto relative overflow-hidden">
      {/* Subtle Background Gradient Orb */}
      <div className="absolute -top-64 left-1/2 -translate-x-1/2 w-full h-[600px] bg-sky-600/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.span 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-xs font-bold uppercase tracking-widest text-sky-400 bg-sky-950 px-4 py-2 rounded-full inline-block mb-10 border border-sky-800"
      >
        Digital Growth Agency
      </motion.span>

      <motion.h1 
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.7 }}
        className="text-6xl md:text-8xl font-black text-slate-50 my-6 tracking-tighter leading-[0.9]"
      >
        Scale Your Brand with <span className="text-sky-500">NorthPeak Digital</span>
      </motion.h1>

      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="text-slate-300 text-lg md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed"
      >
        We build modern web development solutions, strategic designs, and data-driven marketing tailored to accelerate your business impact.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="flex flex-col sm:flex-row justify-center gap-5 relative z-10"
      >
        <a href="#contact" className="bg-sky-500 text-slate-950 px-10 py-4 rounded-full font-extrabold hover:bg-sky-400 transition transform hover:-translate-y-1 shadow-[0_0_20px_rgba(56,189,248,0.3)]">
          Start Your Project
        </a>
        <a href="#services" className="border border-slate-700 text-slate-200 px-10 py-4 rounded-full font-extrabold hover:bg-slate-800/60 transition">
          Explore Services
        </a>
      </motion.div>
    </section>
  );
}