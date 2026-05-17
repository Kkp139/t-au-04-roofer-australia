"use client";
import { motion } from "framer-motion";

const testimonials = [
  { name: "Paul & Karen H.", suburb: "Kenmore, QLD", rating: 5, text: "Full Colorbond re-roof on our Queenslander. Peak Roofing were professional from start to finish. Quote was fair, crew was punctual and the roof looks fantastic. Already recommended to three neighbours." },
  { name: "Michael D.", suburb: "Chermside, QLD", rating: 5, text: "After the January storms, half our tiles were broken. Peak came out within 2 days, fixed everything and helped us with the insurance claim. Stress-free experience." },
  { name: "Sandra W.", suburb: "Carindale, QLD", rating: 5, text: "Roof restoration — pressure clean, re-bedding and coating. Roof looks brand new and the report said it added 15+ years of life. Great value for money." },
  { name: "Tony L.", suburb: "Moggill, QLD", rating: 5, text: "Gutter replacement on our acreage property. Long run, complex job but Peak handled it without any fuss. Good communication throughout and cleaned up perfectly." },
  { name: "Jennifer M.", suburb: "Paddington, QLD", rating: 5, text: "Heritage home tile replacement — they were careful with our original tiles and matched the new ones perfectly. Respectful of our property and very tidy workers." },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-white" id="reviews">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-3">What Customers Say</h2>
          <div className="flex items-center justify-center gap-2">
            <span className="text-amber-400 text-xl">★★★★★</span>
            <span className="text-slate-600 font-medium">5.0 Google Rating · 4,000+ roofs done</span>
          </div>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" as const }}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <div className="flex mb-3">{Array.from({length: t.rating}).map((_, j) => <span key={j} className="text-amber-400">★</span>)}</div>
              <p className="text-slate-700 text-sm leading-relaxed mb-4 italic">&quot;{t.text}&quot;</p>
              <div className="border-t border-slate-200 pt-4">
                <div className="font-bold text-[#1a1a1a]">{t.name}</div>
                <div className="text-red-600 text-xs font-medium">{t.suburb}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
