import React from 'react';
import { motion } from 'framer-motion';

export default function Services() {
  const services = [
    { title: "Web Development", desc: "Fast, modern web apps built with pristine, scalable code.", icon: "⚡" },
    { title: "UI/UX Design", desc: "User-centric designs focused on clarity and market impact.", icon: "🎨" },
    { title: "SEO Optimization", desc: "Improve search visibility and drive organic growth consistently.", icon: "📈" },
    { title: "Digital Marketing", desc: "Data-driven advertising campaigns to grow your active audience.", icon: "📣" },
    { title: "Brand Strategy", desc: "Define your voice, visuals, and market positioning effectively.", icon: "💡" },
    { title: "Performance Audits", desc: "Optimize loading speeds and accessibility standards seamlessly.", icon: "🛠️" }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  return (
    <section id="services" className="py-24 bg-slate-900 px-6 border-y border-slate-800">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-black text-center text-slate-50 mb-6 tracking-tight">Our Core Services</h2>
        <p className="text-slate-300 text-center mb-16 max-w-xl mx-auto font-medium">Full-stack digital solutions tailored to accelerate your agency or business outcomes.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((item, index) => (
            <motion.div 
              key={index} 
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={cardVariants}
              className="bg-slate-950 p-10 rounded-3xl shadow-lg border border-slate-800 group hover:border-sky-800 transition transform hover:-translate-y-1.5"
            >
              <div className="w-16 h-16 bg-slate-800 text-3xl text-sky-400 rounded-2xl flex items-center justify-center font-bold mb-8 group-hover:bg-sky-950 group-hover:text-sky-300 transition">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-50 mb-4 tracking-tight">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed font-light">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}