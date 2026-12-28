
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ShieldAlert,
  Globe2,
  Bot,
  ChevronDown,
  FileText,
} from 'lucide-react';
import { domains, eventConfig } from '../data/eventData';
import { SectionHeader } from '../components/SectionHeader';

const iconMap = {
  Sparkles,
  ShieldAlert,
  Globe2,
  Bot,
};

const accentStyles = {
  orange: {
    bar: 'bg-[#FF854A]',
    text: 'text-[#FF854A]',
    border: 'border-[#FF854A]/45',
    badge: 'bg-[#FF854A]/10 text-[#FF854A] border-[#FF854A]/30',
  },
  cyan: {
    bar: 'bg-[#48C9E8]',
    text: 'text-[#48C9E8]',
    border: 'border-[#48C9E8]/45',
    badge: 'bg-[#48C9E8]/10 text-[#48C9E8] border-[#48C9E8]/30',
  },
  violet: {
    bar: 'bg-[#7651A3]',
    text: 'text-[#b79be0]',
    border: 'border-[#7651A3]/60',
    badge: 'bg-[#302047] text-[#F3F1F5] border-[#7651A3]/50',
  },
  pink: {
    bar: 'bg-[#E94B91]',
    text: 'text-[#E94B91]',
    border: 'border-[#E94B91]/50',
    badge: 'bg-[#E94B91]/10 text-[#E94B91] border-[#E94B91]/30',
  },
};

export function Domains() {
  const [expandedId, setExpandedId] = useState(null);

  const toggle = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="domains"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#090A10] hud-grid-bg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <div className="mb-12">
          <SectionHeader
            code="SEC // 03"
            kicker="Hackathon Themes"
            title="Domains &"
            accentWord="Focus Areas"
            description="HYP 8.0 carries an Open Theme, bringing together four areas of innovation. Explore each theme and discover the possibilities within it."
          />
        </div>

        {/* Four Domain Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 items-start">

          {domains.map((domain, idx) => {
            const Icon = iconMap[domain.icon] || Globe2;
            const style = accentStyles[domain.accent] || accentStyles.orange;
            const isOpen = expandedId === domain.id;

            return (
              <motion.article
                key={domain.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className={`relative bg-[#111323] border min-h-[360px] transition-colors ${isOpen
                  ? style.border
                  : 'border-[#F3F1F5]/12 hover:border-[#F3F1F5]/25'
                  }`}
              >

                {/* Top Accent Line */}
                <div
                  className={`h-[3px] w-full ${style.bar}`}
                  aria-hidden="true"
                />

                <div className="p-6 flex flex-col min-h-[357px]">

                  {/* Icon and Track Number */}
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <span
                      className={`inline-flex items-center justify-center w-11 h-11 bg-[#090A10] border border-[#F3F1F5]/12 ${style.text}`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>

                    <span className="font-mono text-[11px] tracking-[0.18em] text-[#A9A4B8]">
                      {domain.code}
                    </span>
                  </div>

                  {/* Theme Name */}
                  <h3 className="font-display text-xl sm:text-[1.35rem] font-extrabold uppercase leading-tight text-[#F3F1F5] min-h-[3.8rem]">
                    {domain.name}
                  </h3>

                  {/* Theme Tagline */}
                  <p
                    className={`mt-2 mb-3 text-xs italic tracking-wide min-h-[2.5rem] flex items-center ${style.text}`}
                  >
                    {domain.tagline}
                  </p>

                  {/* Short Description */}
                  <p className="text-sm leading-relaxed text-[#A9A4B8] min-h-[4.5rem]">
                    {domain.shortDescription}
                  </p>

                  {/* View Details Button */}
                  <button
                    type="button"
                    onClick={() => toggle(domain.id)}
                    aria-expanded={isOpen}
                    aria-controls={`domain-panel-${domain.id}`}
                    className="mt-auto pt-6 w-full flex items-center justify-between px-4 py-2.5 bg-[#090A10] border border-[#F3F1F5]/14 hover:border-[#FF854A]/60 text-[#F3F1F5] font-mono text-xs tracking-[0.14em] uppercase transition-colors cursor-pointer"
                  >
                    <span>
                      {isOpen ? 'Hide Details' : 'View Details'}
                    </span>

                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${isOpen
                        ? 'rotate-180 text-[#FF854A]'
                        : 'text-[#A9A4B8]'
                        }`}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Expandable Theme Overview */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`domain-panel-${domain.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{
                          duration: 0.25,
                          ease: 'easeInOut',
                        }}
                        className="overflow-hidden"
                      >
                        <div className="pt-5 mt-5 border-t border-[#F3F1F5]/10">

                          <p
                            className={`font-mono text-[11px] uppercase tracking-[0.16em] mb-3 ${style.text}`}
                          >
                            ABOUT THIS THEME
                          </p>

                          <p className="text-sm leading-relaxed text-[#F3F1F5]/90">
                            {domain.themeOverview}
                          </p>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              </motion.article>
            );
          })}

        </div>

        {/* Editable Challenge Resource Strip */}
        <div className="mt-10 border border-[#F3F1F5]/10 bg-[#111323] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">

          {eventConfig.resources.map((res) => (
            <div
              key={res.title}
              className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >

              <div className="flex items-start gap-3.5">
                <span className="inline-flex items-center justify-center w-10 h-10 bg-[#302047] border border-[#7651A3]/50 text-[#FF854A] shrink-0">
                  <FileText className="w-5 h-5" aria-hidden="true" />
                </span>

                <div>
                  <h3 className="font-display text-xl font-bold uppercase tracking-wide text-[#F3F1F5]">
                    {res.title}
                  </h3>

                  <p className="text-sm text-[#A9A4B8] mt-0.5">
                    {res.subtitle}
                  </p>
                </div>
              </div>

              {res.href ? (
                <a
                  href={res.href}
                  download
                  className="shrink-0 inline-flex items-center justify-center px-4 py-2.5 bg-[#FF854A] text-[#090A10] font-mono text-xs font-semibold uppercase tracking-[0.14em] clip-chamfer-btn hover:bg-[#ff9866] transition-colors"
                >
                  Download Template
                </a>
              ) : (
                <span className="shrink-0 inline-flex items-center justify-center px-4 py-2 border border-[#F3F1F5]/16 bg-[#090A10] text-[#A9A4B8] font-mono text-[11px] uppercase tracking-[0.16em]">
                  {res.statusLabel}
                </span>
              )}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
