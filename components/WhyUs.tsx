"use client";
import { motion } from "framer-motion";

const reasons = [
  { icon: "🪪", title: "QBCC Licensed", desc: "All our roofers hold current QBCC licences. Roofing work over $3,300 requires a licence — always check before hiring." },
  { icon: "💰", title: "Upfront Pricing", desc: "We quote before we start. No surprise invoices. Fixed price for replacements, clear hourly for small repairs." },
  { icon: "🛡️", title: "10-Year Warranty", desc: "10-year workmanship warranty on all roof replacements and restorations. Product warranties additional." },
  { icon: "🌧️", title: "Insurance Assistance", desc: "We provide detailed reports and photos to support your insurance claim for storm damage — at no extra charge." },
  { icon: "🧹", title: "Site Clean-Up Included", desc: "We remove and dispose of all old roofing material. Your property is left clean and tidy on completion." },
  { icon: "📞", title: "Responsive & Reliable", desc: "We answer our phones, show up when we say, and complete jobs on time. Simple as that." },
];

export default function WhyUs() {
  return (
    <section className="py-20 bg-white" id="why-us">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="text-red-600 font-semibold text-sm uppercase tracking-wider">Why Peak Roofing</span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] mt-2 mb-4">Why Brisbane Trusts Us</h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <motion.div key={r.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1, ease: "easeOut" as const }}
              className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="text-3xl shrink-0">{r.icon}</div>
              <div>
                <h3 className="font-bold text-[#1a1a1a] mb-2">{r.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{r.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
