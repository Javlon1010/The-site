'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  { question: 'How long does vehicle shipping usually take?', answer: 'Most shipments move within 4–8 days depending on route and service option. We provide a clear delivery window before pickup.' },
  { question: 'Do you offer door-to-door service?', answer: 'Yes, our standard process includes door-to-door delivery where available, with local pickup and drop-off support.' },
  { question: 'Is my vehicle insured during transport?', answer: 'All shipments are handled by licensed carriers with comprehensive liability coverage and verified safety protocols.' },
  { question: 'How can I track my shipment?', answer: 'Use our live tracking page, or contact your dedicated shipment coordinator for real-time status updates.' }
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.35em] text-blue-700">FAQ</p>
        <h2 className="mt-3 text-3xl font-semibold text-slate-950">Questions our customers ask most often</h2>
      </div>
      <div className="space-y-4">
        {faqs.map((item, index) => {
          const open = index === openIndex;
          return (
            <div key={item.question} className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50">
              <button
                type="button"
                onClick={() => setOpenIndex(open ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="text-base font-semibold text-slate-900">{item.question}</span>
                <span className="text-xl text-slate-600">{open ? '−' : '+'}</span>
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-6 pb-5 text-sm leading-7 text-slate-600">
                    <p>{item.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
