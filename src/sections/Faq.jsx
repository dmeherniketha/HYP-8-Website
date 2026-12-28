import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { faqs } from '../data/eventData';
import { SectionHeader } from '../components/SectionHeader';

export function Faq() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="relative py-20 sm:py-24 lg:py-28 bg-[#090A10]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeader
              code="SEC // 09"
              kicker="FAQ"
              title="Got"
              accentWord="Questions?"
              description="Key logistics retained from HYP 7.0 and annotated where HYP 8.0 details are still to be confirmed. Expand any item for the answer."
            />
          </div>

          <div className="lg:col-span-7 border-t border-[#F3F1F5]/14">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="border-b border-[#F3F1F5]/12"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${idx}`}
                    className="w-full py-5 px-1 flex items-start justify-between gap-4 text-left group cursor-pointer"
                  >
                    <span className="flex items-start gap-3.5">
                      <span className="font-mono text-xs text-[#FF854A] pt-1 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#F3F1F5] group-hover:text-[#FF854A] transition-colors">
                        {faq.question}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 mt-1 w-7 h-7 flex items-center justify-center border transition-colors ${
                        isOpen
                          ? 'border-[#FF854A] bg-[#FF854A] text-[#090A10]'
                          : 'border-[#F3F1F5]/18 text-[#A9A4B8] group-hover:border-[#FF854A]/60'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${idx}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <p className="pl-9 pr-4 pb-6 text-sm sm:text-[15px] leading-relaxed text-[#A9A4B8]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
