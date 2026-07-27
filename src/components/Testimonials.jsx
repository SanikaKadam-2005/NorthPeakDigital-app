import React from 'react';
import { motion } from 'framer-motion';

export default function Testimonials() {
  const reviews = [
    { name: "Alex Turner", role: "CEO, TechCorp", text: "NorthPeak Digital completely revamped our online platform. Our conversion rates went up by 140%." },
    { name: "Sarah Jenkins", role: "Marketing Director", text: "Exceptional code quality and design sensitivity. Delivered everything ahead of schedule!" },
    { name: "David Chen", role: "Founder, GrowthLab", text: "The team delivered modern aesthetics and pristine responsiveness across every display size." }
  ];

  return (
    <section id="results" className="py-24 px-6 max-w-7xl mx-auto">
      <h2 className="text-5xl font-black text-center text-slate-50 mb-6 tracking-tight">Measurable Client Impact</h2>
      <p className="text-slate-300 text-center mb-16 max-w-lg mx-auto font-medium">See how we deliver real outcomes for leading teams globally.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((item, idx) => (
          <motion.div 
            key={idx} 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: idx * 0.15, duration: 0.5 }}
            className="border border-slate-800 p-8 rounded-3xl bg-slate-900/60 shadow-[0_0_30px_rgba(255,255,255,0.02)]"
          >
            <p className="text-slate-200 leading-relaxed font-light mb-8 italic text-lg border-l-4 border-sky-600 pl-5">"{item.text}"</p>
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center text-xl font-black text-sky-400">
                    {item.name[0]}
                </div>
                <div>
                    <h4 className="font-bold text-slate-50 text-xl tracking-tight">{item.name}</h4>
                    <p className="text-sm text-sky-500 font-semibold">{item.role}</p>
                </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}