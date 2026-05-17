"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function QuoteForm() {
  const [form, setForm] = useState({ name: "", phone: "", suburb: "", service: "", details: "" });

  return (
    <section className="py-20 bg-slate-50" id="contact">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-10">
          <span className="text-red-600 font-semibold text-sm uppercase tracking-wider">Get Started</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] mt-2 mb-4">Book Free Roof Inspection</h2>
          <p className="text-slate-600">Free inspection, free report, free quote. No obligation whatsoever.</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }}
          className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <div className="grid sm:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Your Name *</label>
              <input className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400 bg-white"
                placeholder="Full name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Phone Number *</label>
              <input className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400 bg-white"
                placeholder="0400 000 000" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Suburb *</label>
              <input className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400 bg-white"
                placeholder="e.g. Kenmore" value={form.suburb} onChange={e => setForm({...form, suburb: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Service Required</label>
              <select className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400 bg-white"
                value={form.service} onChange={e => setForm({...form, service: e.target.value})}>
                <option value="">Select service</option>
                <option>Roof Replacement</option>
                <option>Roof Repair</option>
                <option>Storm Damage Repair</option>
                <option>Gutter Replacement</option>
                <option>Re-Roofing</option>
                <option>Roof Restoration</option>
                <option>Free Inspection</option>
              </select>
            </div>
          </div>
          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Tell Us More</label>
            <textarea className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-red-400 bg-white resize-none" rows={3}
              placeholder="Describe the issue or what you need..." value={form.details} onChange={e => setForm({...form, details: e.target.value})} />
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="tel:0731234567"
              className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white py-4 rounded-xl font-bold text-base transition-all">
              📞 Call (07) 3123 4567
            </a>
            <button className="flex-1 bg-[#1a1a1a] hover:bg-black text-white py-4 rounded-xl font-bold text-base transition-all">
              📧 Send Enquiry
            </button>
          </div>
          <p className="text-center text-xs text-slate-400 mt-4">Free inspection · Response within 2 hours · Mon–Sat 7am–5pm</p>
        </motion.div>
      </div>
    </section>
  );
}
