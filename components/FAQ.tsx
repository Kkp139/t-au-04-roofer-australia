"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  { q: "Do I need a licensed roofer in Queensland?", a: "Yes. In Queensland, roofing work over $3,300 (including GST) must be carried out by a QBCC licensed contractor. Always verify a roofer's licence on the QBCC licence register before engaging them." },
  { q: "How much does a roof replacement cost in Brisbane?", a: "A typical roof replacement on a standard Brisbane home ranges from $8,500 for Colorbond to $15,000+ for tile. Factors include roof size, pitch, accessibility and material choice. We provide free, detailed quotes." },
  { q: "How long does a roof replacement take?", a: "Most residential roof replacements take 1–3 days depending on size and complexity. We give you a realistic timeline in the quote and minimise disruption to your household." },
  { q: "Can you help with my insurance claim for storm damage?", a: "Yes. We provide detailed written reports with photos documenting storm damage, which insurers require for claims. This service is included at no extra cost when we do the repairs." },
  { q: "What is the difference between roof restoration and replacement?", a: "Restoration involves cleaning, re-bedding ridge caps, filling cracks and applying a protective coating — it extends roof life by 10–15 years and costs significantly less than replacement. We recommend restoration when the underlying structure is sound." },
  { q: "Do you offer gutters with a roof replacement?", a: "Yes. Most roof replacements include gutter replacement as part of the package. We install quad or fascia gutters in Colorbond. Leaf guards can be added. We quote gutters as a combined or separate line item." },
  { q: "What warranty do you provide?", a: "We provide a 10-year workmanship warranty on all roof replacements and restorations. Material/product warranties are additional and vary by product (e.g., Colorbond comes with a 36-year steel warranty from BlueScope)." },
  { q: "How soon can you start work?", a: "For small repairs, we can often start within 1–2 days. For full replacements, typical lead time is 1–2 weeks depending on scheduling. We prioritise genuine storm emergencies." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="py-20 bg-white" id="faq">
      <div className="max-w-3xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-4">Frequently Asked Questions</h2>
        </motion.div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.05, ease: "easeOut" as const }}
              className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-[#1a1a1a] hover:bg-slate-100 transition-colors text-sm">
                <span>{f.q}</span>
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-red-500 text-2xl leading-none ml-4 shrink-0">+</motion.span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" as const }} className="overflow-hidden">
                    <p className="px-6 pb-5 text-slate-600 text-sm leading-relaxed">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
