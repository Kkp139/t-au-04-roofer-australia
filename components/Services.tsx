"use client";
import { motion } from "framer-motion";

const services = [
  { icon: "🏠", title: "Roof Replacement", desc: "Full roof replacements in Colorbond steel or concrete/terracotta tiles. Supply, remove and replace with new flashing, gutters and downpipes.", price: "From $8,500" },
  { icon: "🔧", title: "Roof Repairs", desc: "Broken tiles, leaking roofs, cracked flashing, ridge capping, valley iron replacement and all manner of roof repair work.", price: "From $250" },
  { icon: "🌧️", title: "Storm Damage Repairs", desc: "Emergency storm repairs — tarping, tile replacement, flashing repair. Insurance claim assistance provided at no extra cost.", price: "From $350" },
  { icon: "🪣", title: "Gutter Replacement", desc: "Old gutters replaced with quad or fascia gutters. Colorbond or Zincalume options. Leaf guard installation available.", price: "From $45/m" },
  { icon: "🏗️", title: "Re-Roofing", desc: "Strip existing roof and re-roof with new Colorbond or tile. Insulation upgrade available at same time.", price: "From $12,000" },
  { icon: "💧", title: "Roof Restoration", desc: "Pressure clean, re-bed and re-point ridge capping, apply protective membrane coating. Extend your roof life by 15+ years.", price: "From $3,500" },
  { icon: "☀️", title: "Solar Panel Roofing", desc: "Roof preparation and waterproofing for solar panel installation. Flashing and sealant around panel brackets.", price: "From $400" },
  { icon: "🔍", title: "Roof Inspections", desc: "Free visual roof inspection with report. Identify leaks, damage and maintenance needs before they become expensive.", price: "FREE" },
];

export default function Services() {
  return (
    <section className="py-20 bg-slate-50" id="services">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="text-red-600 font-semibold text-sm uppercase tracking-wider">What We Do</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] mt-2 mb-4">Roofing Services</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Complete roofing solutions from emergency repairs to full replacements — all backed by our 10-year workmanship warranty.</p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.06, ease: "easeOut" as const }}
              className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md hover:border-red-200 transition-all group">
              <div className="text-3xl mb-3">{s.icon}</div>
              <h3 className="font-bold text-[#1a1a1a] mb-2 text-sm group-hover:text-red-600 transition-colors">{s.title}</h3>
              <p className="text-slate-600 text-xs leading-relaxed mb-3">{s.desc}</p>
              <span className="text-red-600 font-bold text-sm">{s.price}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
