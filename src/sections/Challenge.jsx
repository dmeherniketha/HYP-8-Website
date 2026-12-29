
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import challengeWorkspace from '../assets/challenge-workspace.jpg';
import { sprintStats, sprintPhases } from '../data/eventData';
import { SectionHeader } from '../components/SectionHeader';

export function Challenge() {
  const [activePhaseIdx, setActivePhaseIdx] = useState(0);
  const activePhase = sprintPhases[activePhaseIdx];

  return (
    <section
      id="challenge"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#181227]"
      style={{
        backgroundImage:
          'linear-gradient(180deg, #111323 0%, #1d1530 55%, #111323 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          code="SEC // 04"
          kicker="The Experience"
          title="The 24-Hour"
          accentWord="Challenge"
          stars={5}
          description="One uninterrupted sprint from blank repository to live demo. Click any milestone below to inspect how the build unfolds across the clock."
        />

        {/* Key stats strip - only three statistics */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-3 border border-[#F3F1F5]/12 bg-[#090A10]">
          {sprintStats.slice(0, 3).map((stat, idx) => (
            <div
              key={stat.label}
              className={`p-5 sm:p-6 border-[#F3F1F5]/10 ${idx < 2 ? 'border-b lg:border-b-0' : ''
                } ${idx % 2 === 0
                  ? 'border-r'
                  : 'lg:border-r lg:last:border-r-0'
                }`}
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A9A4B8]">
                {stat.label}
              </div>

              <div className="font-display text-4xl sm:text-5xl font-extrabold text-[#FF854A] leading-none mt-2 tabular-nums">
                {stat.value}
              </div>

              <div className="text-xs text-[#A9A4B8] mt-1.5">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive sprint visual + phase selector */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

          {/* Interactive phases */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#090A10] border border-[#F3F1F5]/12 p-5 sm:p-6">
            <div>
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#48C9E8] mb-4">
                // Sprint Progress — Select Hour
              </div>

              <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                {sprintPhases.map((phase, idx) => {
                  const selected = idx === activePhaseIdx;

                  return (
                    <button
                      key={phase.hour}
                      type="button"
                      onClick={() => setActivePhaseIdx(idx)}
                      className={`py-2.5 px-1 border font-mono text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${selected
                        ? 'bg-[#FF854A] border-[#FF854A] text-[#090A10]'
                        : idx < activePhaseIdx
                          ? 'bg-[#302047]/65 border-[#7651A3]/60 text-[#F3F1F5]'
                          : 'bg-[#111323] border-[#F3F1F5]/12 text-[#A9A4B8] hover:border-[#F3F1F5]/30'
                        }`}
                      aria-pressed={selected}
                    >
                      {phase.hour}
                    </button>
                  );
                })}
              </div>

              {/* Active progress track */}
              <div className="mt-3 h-1 w-full bg-[#111323] overflow-hidden">
                <motion.div
                  className="h-full bg-[#FF854A]"
                  animate={{
                    width: `${((activePhaseIdx + 1) / sprintPhases.length) * 100}%`,
                  }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhase.hour}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="mt-6"
                >
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#E94B91] mb-2">
                    <span>{activePhase.hour} Mark</span>
                    <span>•</span>
                    <span className="text-[#48C9E8]">
                      {activePhase.checkpoint}
                    </span>
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#F3F1F5] leading-tight">
                    {activePhase.title}
                  </h3>

                  <p className="mt-3 text-base leading-relaxed text-[#A9A4B8]">
                    {activePhase.summary}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 pt-4 border-t border-[#F3F1F5]/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#A9A4B8]">
              <span>Phase 0{activePhaseIdx + 1} / 0{sprintPhases.length}</span>
              <span>Software · Hardware · Open Build</span>
            </div>
          </div>

          {/* Hardware/code workspace photo */}
          <div className="lg:col-span-6 relative bg-[#090A10] border border-[#F3F1F5]/12 clip-chamfer-md overflow-hidden flex flex-col">
            <div className="relative flex-1 min-h-[260px] aspect-[16/10] lg:aspect-auto">
              <img
                src={challengeWorkspace}
                alt="Overnight hackathon desk with a laptop running code, electronics breadboard with jumper wires, earbuds, and system architecture sketches"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090A10]/85 via-[#302047]/15 to-transparent"
              />

              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em]">
                <span className="px-2.5 py-1 bg-[#090A10]/90 border border-[#FF854A]/45 text-[#FF854A]">
                  Code + Prototyping
                </span>

                <span className="px-2.5 py-1 bg-[#090A10]/90 border border-[#F3F1F5]/15 text-[#F3F1F5]">
                  Live Demo Required
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
