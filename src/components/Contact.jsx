import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Enter a valid email address';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setErrors({});
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }
  };

  const inputClass = "w-full bg-slate-900 text-slate-100 border border-slate-700 p-4 rounded-xl focus:ring-2 focus:ring-sky-600 focus:border-sky-800 outline-none transition";

  return (
    <section id="contact" className="py-24 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
          <h2 className="text-5xl font-black text-center text-slate-50 mb-6 tracking-tight">Start Your Project</h2>
          <p className="text-slate-300 text-center mb-16 max-w-lg mx-auto font-medium">Send us a message and we'll get back to you within 24 hours.</p>

          {submitted && (
            <div className="bg-sky-950 border border-sky-600 text-sky-200 px-6 py-4 rounded-2xl mb-10 text-center font-bold">
              Thank you! Your message has been sent successfully.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-7 bg-slate-900 border border-slate-800 p-12 rounded-3xl shadow-2xl">
            <div>
              <label htmlFor="user-name" className="block text-sm font-bold text-slate-300 mb-2">Name</label>
              <input
                id="user-name"
                type="text"
                className={inputClass}
                placeholder="Enter your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              {errors.name && <p className="text-red-400 text-xs mt-2 font-medium">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="user-email" className="block text-sm font-bold text-slate-300 mb-2">Email</label>
              <input
                id="user-email"
                type="email"
                className={inputClass}
                placeholder="Enter your business email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              {errors.email && <p className="text-red-400 text-xs mt-2 font-medium">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="user-message" className="block text-sm font-bold text-slate-300 mb-2">Message</label>
              <textarea
                id="user-message"
                rows="5"
                className={inputClass}
                placeholder="Describe your project goals"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              ></textarea>
              {errors.message && <p className="text-red-400 text-xs mt-2 font-medium">{errors.message}</p>}
            </div>

            <button type="submit" className="w-full bg-sky-500 text-slate-950 font-black py-4 rounded-xl hover:bg-sky-400 transition text-lg tracking-tight">
              Submit Inquiry
            </button>
          </form>
      </motion.div>
    </section>
  );
}