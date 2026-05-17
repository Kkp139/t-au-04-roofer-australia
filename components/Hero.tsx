"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1a1a1a]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-[#2a1010] to-[#1a0a0a]" />
      <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-red-500/10 blur-3xl" />
      <div className="absolute bottom-10 left-10 w-64 h-64 rounded-full bg-orange-500/10 blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease: "easeOut" as const }}>
            <div className="inline-flex items-center gap-2 bg-red-500/15 border border-red-500/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
              <span className="text-red-300 text-xs font-semibold tracking-wider uppercase">QBCC Licensed Roofers · Brisbane QLD</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Brisbane&apos;s Trusted
              <span className="block text-red-400">Roof Specialists</span>
            </h1>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              Peak Roofing — QBCC licensed roofers serving Brisbane and SE Queensland. Roof replacements, storm repairs, Colorbond and tile roofing. Free roof inspection. 10-year workmanship warranty on every job.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <a href="tel:0731234567"
                className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-500 text-white px-7 py-4 rounded-xl font-bold text-base transition-all shadow-lg">
                📞 (07) 3123 4567
              </a>
              <a href="#contact"
                className="flex items-center justify-center gap-2 border border-slate-400 text-slate-200 hover:bg-white hover:text-[#1a1a1a] px-7 py-4 rounded-xl font-bold text-base transition-all">
                Free Roof Inspection
              </a>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-slate-300">
              <span className="flex items-center gap-1.5"><span className="text-red-400">✓</span> QBCC Licensed</span>
              <span className="flex items-center gap-1.5"><span className="text-red-400">✓</span> Free Inspections</span>
              <span className="flex items-center gap-1.5"><span className="text-red-400">✓</span> 10-Year Warranty</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" as const }}>
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
              <div className="grid grid-cols-2 gap-5 mb-6">
                {[
                  { v: "20+", l: "Years Experience" },
                  { v: "4,000+", l: "Roofs Completed" },
                  { v: "10yr", l: "Workmanship Warranty" },
                  { v: "5★", l: "Google Rating" },
                ].map((s, i) => (
                  <motion.div key={s.l} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.1, ease: "easeOut" as const }}
                    className="text-center p-4 bg-white/5 rounded-2xl border border-white/10">
                    <div className="text-2xl font-bold text-red-400 mb-1">{s.v}</div>
                    <div className="text-slate-400 text-xs">{s.l}</div>
                  </motion.div>
                ))}
              </div>
              <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-5">
                <p className="text-red-300 font-semibold text-sm mb-2">🌧️ Storm Damage? Act Fast</p>
                <p className="text-slate-300 text-sm mb-3">Brisbane storm season causes major roof damage. We provide free inspections and insurance claim assistance — call today.</p>
                <a href="tel:0731234567"
                  className="w-full block text-center bg-red-600 hover:bg-red-500 text-white py-3 rounded-xl font-bold text-sm transition-colors">
                  Book Free Inspection
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
