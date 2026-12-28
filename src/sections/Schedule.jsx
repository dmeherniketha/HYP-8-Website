
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Info } from 'lucide-react';
import { scheduleItems, scheduleMeta } from '../data/eventData';
import { SectionHeader } from '../components/SectionHeader';

const dayFilters = ['All', 'Day 1', 'Day 2'];

const tagColor = {
  'CHECK-IN': 'text-[#48C9E8] border-[#48C9E8]/35 bg-[#48C9E8]/10',
  KICKOFF: 'text-[#FF854A] border-[#FF854A]/40 bg-[#FF854A]/10',
  BUILD: 'text-[#b79be0] border-[#7651A3]/55 bg-[#302047]/70',
  MEAL: 'text-[#F3F1F5] border-[#F3F1F5]/20 bg-[#171A2E]',
  DEMO: 'text-[#FF854A] border-[#FF854A]/40 bg-[#FF854A]/10',
  AWARDS: 'text-[#E94B91] border-[#E94B91]/40 bg-[#E94B91]/10',
};

export function Schedule() {
  const [selectedDay, setSelectedDay] = useState('All');

  const visibleItems =
    selectedDay === 'All'
      ? scheduleItems
      : scheduleItems.filter((item) => item.day === selectedDay);

  return (
    <section
      id="schedule"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#090A10]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeader
            code="SEC // 05"
            kicker="Event Schedule"
            title="Run Of"
            accentWord="Show"
            description="A structured 24-hour flow from morning check-in through overnight build sprints, judging demos, and closing awards."
          />

          {/* Day Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter schedule by day"
            className="inline-flex self-start border border-[#F3F1F5]/14 bg-[#111323] p-1"
          >
            {dayFilters.map((day) => {
              const active = selectedDay === day;

              return (
                <button
                  key={day}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDay(day)}
                  className={`relative px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer ${active
                    ? 'text-[#090A10] font-semibold'
                    : 'text-[#A9A4B8] hover:text-[#F3F1F5]'
                    }`}
                >
                  {active && (
                    <motion.span
                      layoutId="schedule-day-tab"
                      className="absolute inset-0 bg-[#FF854A]"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                      }}
                    />
                  )}

                  <span className="relative z-10">{day}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Reference notice */}
        {scheduleMeta.isReference && (
          <div className="mb-8 flex items-start gap-2.5 border-l-2 border-[#FF854A] bg-[#111323] px-4 py-3 text-xs sm:text-sm text-[#A9A4B8]">
            <Info
              className="w-4 h-4 text-[#FF854A] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span>{scheduleMeta.note}</span>
          </div>
        )}

        {/* Timeline rows */}
        <div className="border-t border-[#F3F1F5]/12">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => (
              <motion.div
                key={`${item.day}-${item.time}-${item.title}`}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 py-5 sm:py-6 border-b border-[#F3F1F5]/10 hover:bg-[#111323]/60 transition-colors px-2 sm:px-4"
              >
                {/* Day & Time */}
                <div className="md:col-span-3 flex md:flex-col items-center md:items-start gap-3 md:gap-1">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#FF854A]">
                    {item.day}
                  </span>

                  <span className="inline-flex items-center gap-1.5 font-mono text-sm font-medium text-[#F3F1F5] tabular-nums">
                    <Clock
                      className="w-3.5 h-3.5 text-[#48C9E8]"
                      aria-hidden="true"
                    />
                    {item.time}
                  </span>
                </div>

                {/* Title & description */}
                <div className="md:col-span-7">
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#F3F1F5]">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-sm leading-relaxed text-[#A9A4B8]">
                    {item.description}
                  </p>
                </div>

                {/* Tag */}
                <div className="md:col-span-2 flex md:justify-end items-start">
                  <span
                    className={`inline-flex px-2.5 py-1 border font-mono text-[10px] tracking-[0.16em] uppercase ${tagColor[item.tag] || tagColor.BUILD
                      }`}
                  >
                    {item.tag}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
