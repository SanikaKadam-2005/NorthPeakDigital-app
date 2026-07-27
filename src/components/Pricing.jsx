import React from 'react';
import { motion } from 'framer-motion';

export default function Pricing() {
  const plans = [
    { name: "Starter", price: "$499", features: ["Single Page Site", "Responsive Layout", "Basic SEO Setup", "1 Week Support"] },
    { name: "Pro", price: "$999", popular: true, features: ["Multi-page Web App", "Custom Animations", "Advanced Performance", "1 Month Support"] },
    { name: "Enterprise", price: "$1,999", features: ["Dedicated Developer", "Full Strategy & Design", "Custom Integrations", "24/7 Priority Support"] }
  ];

  return (
    <section id="pricing" className="py-24 bg-slate-900 px-6 border-y border-slate-800">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-black text-center text-slate-50 mb-6 tracking-tight">Flexible Agency Tiers</h2>
        <p className="text-slate-300 text-center mb-16 max-w-lg mx-auto font-medium">Simple pricing built to suit businesses at every growth stage.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-stretch">
          {plans.map((plan, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`p-10 rounded-[30px] flex flex-col transition shadow-2xl relative ${plan.popular ? 'bg-sky-950 border-2 border-sky-500 scale-105 shadow-[0_0_50px_rgba(56,189,248,0.2)]' : 'bg-slate-950 border border-slate-800'}`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 right-10 bg-sky-500 text-slate-950 text-xs px-5 py-1.5 rounded-full font-extrabold uppercase tracking-wider">
                  Most Popular
                </span>
              )}
              <h3 className="text-3xl font-extrabold text-slate-50 mb-5 tracking-tight">{plan.name}</h3>
              <p className="text-6xl font-black text-slate-50 my-6 tracking-tighter">{plan.price}<span className="text-sm font-medium text-slate-400"> / project</span></p>
              <ul className="space-y-4 mb-12 text-slate-300 font-medium">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-3">
                    <span className="text-sky-400 font-black">✓</span> {f}
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`w-full block text-center py-4 rounded-full font-bold transition mt-auto ${plan.popular ? 'bg-sky-500 text-slate-950 hover:bg-sky-400' : 'bg-slate-800 text-slate-100 hover:bg-slate-700'}`}>
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}