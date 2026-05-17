"use client";
import { motion } from "framer-motion";

const types = [
  {
    name: "Colorbond Steel",
    pros: ["Lightweight & durable","30+ year lifespan","Low maintenance","Huge colour range","Fire resistant BAL rated options","Great for low-pitch roofs"],
    bestFor: "New builds, re-roofing, modern homes",
    popular: true,
  },
  {
    name: "Concrete Tiles",
    pros: ["Heavy & robust","Excellent insulation","Classic look","Long lifespan","Easy individual tile replacement","Cost-effective"],
    bestFor: "Traditional homes, Queenslanders",
    popular: false,
  },
  {
    name: "Terracotta Tiles",
    pros: ["Premium natural material","Exceptional durability (50+ yrs)","Beautiful aesthetics","Excellent thermal properties","Heritage & character homes"],
    bestFor: "Heritage homes, premium builds",
    popular: false,
  },
];

export default function RoofTypes() {
  return (
    <section className="py-20 bg-[#1a1a1a]" id="roof-types">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="text-red-400 font-semibold text-sm uppercase tracking-wider">Materials</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-4">Roofing Types We Install</h2>
          <p className="text-slate-400 max-w-xl mx-auto">We work with all major roofing materials. Our team will help you choose the best option for your home and budget.</p>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {types.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.15, ease: "easeOut" as const }}
              className={`rounded-3xl p-7 relative ${t.popular ? "bg-red-600 text-white" : "bg-white/5 border border-white/10"}`}>
              {t.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-red-600 text-xs font-bold px-3 py-1 rounded-full">Most Popular</div>}
              <h3 className={`font-bold text-xl mb-4 ${t.popular ? "text-white" : "text-white"}`}>{t.name}</h3>
              <ul className="space-y-2 mb-5">
                {t.pros.map(p => (
                  <li key={p} className={`flex items-center gap-2 text-sm ${t.popular ? "text-red-100" : "text-slate-300"}`}>
                    <span className={t.popular ? "text-white" : "text-red-400"}>✓</span>{p}
                  </li>
                ))}
              </ul>
              <p className={`text-xs ${t.popular ? "text-red-200" : "text-slate-400"}`}>Best for: <span className="font-semibold">{t.bestFor}</span></p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
