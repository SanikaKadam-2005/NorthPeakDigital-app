import React from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const navLinks = ["Home", "Services", "Results", "Pricing", "Contact"];

  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full bg-slate-950/70 backdrop-blur-xl z-50 border-b border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-black text-slate-50">NorthPeak<span className="text-sky-500">.Digital</span></h1>
        
        <div className="hidden md:flex space-x-1 font-medium text-slate-300">
          {navLinks.map((link, i) => (
            <a 
              key={i}
              href={`#${link.toLowerCase()}`} 
              aria-label={`Navigate to ${link} section`}
              className="hover:text-sky-400 hover:bg-slate-800/60 px-4 py-1.5 rounded-full text-sm transition"
            >
              {link}
            </a>
          ))}
        </div>

        <a 
          href="#contact" 
          aria-label="Start Your Project - Go to contact form"
          className="bg-sky-500 text-slate-950 px-5 py-2.5 rounded-full text-sm font-bold hover:bg-sky-400 transition transform hover:scale-105"
        >
          Start Project
        </a>
      </div>
    </motion.nav>
  );
}