"use client";
import { motion } from "framer-motion";

const steps = [
  { n: "01", title: "Free Roof Inspection", desc: "We come out, inspect your roof, take photos and provide a written report — completely free with no obligation to proceed." },
  { n: "02", title: "Detailed Quote", desc: "You receive a fixed-price written quote within 24 hours. We explain exactly what work is needed and why." },
  { n: "03", title: "Scheduled & Confirmed", desc: "We book a date that suits you. You receive SMS reminders the day before and morning of the job." },
  { n: "04", title: "Work Completed", desc: "Our crew arrives on time, completes the work professionally and cleans up fully before leaving. Warranty certificate issued." },
];

export default function Process() {
  return (
    <section className="py-20 bg-slate-50" id="process">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="text-red-600 font-semibold text-sm uppercase tracking-wider">How It Works</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] mt-2 mb-4">Simple, No-Hassle Process</h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 gap-6">
          {steps.map((s, i) => (
            <motion.div key={s.n} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.12, ease: "easeOut" as const }}
              className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex gap-5">
              <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center text-white font-bold text-lg shrink-0">
                {s.n}
              </div>
              <div>
                <h3 className="font-bold text-[#1a1a1a] mb-2">{s.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
