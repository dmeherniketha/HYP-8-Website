import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Clock, Users, Layers } from 'lucide-react';
import heroWorkspace from '../assets/hero-workspace.jpg';
import { eventConfig } from '../data/eventData';
import { CountdownTimer } from '../components/CountdownTimer';
import { StarIndicators } from '../components/SectionHeader';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
});

export function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 bg-[#090A10] overflow-x-clip hud-grid-bg"
    >
      {/* Restrained directional ambient wash (violet + sunset orange) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 60% at 82% 38%, rgba(48, 32, 71, 0.52), transparent 72%), radial-gradient(ellipse 40% 45% at 10% 18%, rgba(255, 133, 74, 0.08), transparent 65%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left editorial column */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-start">
            <motion.div
              {...fadeUp(0)}
              className="inline-flex flex-wrap items-center gap-3 border-l-2 border-[#FF854A] pl-3 mb-5"
            >
              <span className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#F3F1F5]">
                {eventConfig.presentedBy}
              </span>
              <span className="hidden sm:inline-block w-1 h-1 bg-[#E94B91]" aria-hidden="true" />
              <StarIndicators filled={5} accent="#FF854A" />
            </motion.div>

            <motion.div {...fadeUp(0.06)} className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center px-2.5 py-1 bg-[#302047] border border-[#7651A3]/60 font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#F3F1F5] clip-chamfer-sm">
                EDITION {eventConfig.edition}
              </span>
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#48C9E8]">
                {eventConfig.themeLabel}
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.12)}
              className="font-display font-extrabold uppercase text-[#F3F1F5] leading-[0.88] tracking-[-0.015em] text-[clamp(3.6rem,11vw,6.25rem)]"
            >
              <span className="block">{eventConfig.heroHeadingLines[0]}</span>
              <span className="block">{eventConfig.heroHeadingLines[1]}</span>
              <span className="block text-[#FF854A]">
                {eventConfig.heroHeadingLines[2]}
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.18)}
              className="mt-5 text-base sm:text-lg text-[#A9A4B8] max-w-xl leading-relaxed"
            >
              {eventConfig.tagline}
            </motion.p>

            {/* Concise event meta strip */}
            <motion.div
              {...fadeUp(0.24)}
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-y border-[#F3F1F5]/10 py-3 w-full max-w-xl font-mono text-[11px] sm:text-xs uppercase tracking-[0.12em] text-[#F3F1F5]"
            >
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#FF854A]" aria-hidden="true" />
                {eventConfig.durationLabel}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#48C9E8]" aria-hidden="true" />
                {eventConfig.expectedParticipants} Builders
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#E94B91]" aria-hidden="true" />
                {eventConfig.participationLabel}
              </span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              {...fadeUp(0.3)}
              className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto"
            >
              <button
                type="button"
                onClick={() => scrollTo('register')}
                className="inline-flex items-center justify-center gap-2 bg-[#FF854A] hover:bg-[#ff9866] text-[#090A10] font-display text-lg font-extrabold tracking-[0.08em] uppercase px-7 py-3.5 clip-chamfer-btn transition-colors cursor-pointer"
              >
                {eventConfig.registration.ctaLabel}
                <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo('about')}
                className="inline-flex items-center justify-center gap-2 bg-[#111323] hover:bg-[#171A2E] text-[#F3F1F5] border border-[#F3F1F5]/18 hover:border-[#7651A3] font-display text-lg font-bold tracking-[0.08em] uppercase px-7 py-3.5 clip-chamfer-btn transition-colors cursor-pointer"
              >
                Explore Event
                <ArrowDown className="w-4 h-4 text-[#48C9E8]" aria-hidden="true" />
              </button>
            </motion.div>

            {/* Live Countdown */}
            <motion.div {...fadeUp(0.36)} className="mt-7 w-full">
              <CountdownTimer
                targetIso={eventConfig.eventDateIso}
                confirmed={eventConfig.eventDateConfirmed}
                dateLabel={eventConfig.eventDateLabel}
              />
            </motion.div>
          </div>

          {/* Right realistic developer workspace visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-6 relative"
          >
            {/* Corner crosshair HUD brackets */}
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -top-2.5 -left-2.5 w-6 h-6 border-t-2 border-l-2 border-[#FF854A]"
            />
            <span
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-2.5 -right-2.5 w-6 h-6 border-b-2 border-r-2 border-[#7651A3]"
            />

            <div className="relative bg-[#111323] border border-[#F3F1F5]/14 clip-chamfer-hero overflow-hidden">
              <div className="relative aspect-[16/10] sm:aspect-[16/10] lg:aspect-[5/4] xl:aspect-[16/11]">
                <img
                  src={heroWorkspace}
                  alt="Developer workspace with a matte-black laptop displaying code, mechanical keyboard, studio headphones, and coffee mug under moody evening lighting"
                  className="w-full h-full object-cover object-center"
                />
                {/* Subtle palette color-grade scrim (sunset orange + deep violet + dark edge) */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(125deg, rgba(255,133,74,0.12) 0%, rgba(48,32,71,0.18) 48%, rgba(9,10,16,0.52) 100%)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 pointer-events-none bg-gradient-to-t from-[#090A10] via-[#090A10]/60 to-transparent"
                />
              </div>

              {/* Single clean bottom telemetry caption bar */}
              <div className="px-4 sm:px-5 py-3 bg-[#111323] border-t border-[#F3F1F5]/10 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em]">
                <span className="inline-flex items-center gap-2 text-[#F3F1F5]">
                  <span className="w-1.5 h-1.5 bg-[#48C9E8]" aria-hidden="true" />
                  SYS.STATUS: BUILD_READY
                </span>
                <span className="text-[#A9A4B8]">
                  {eventConfig.shortName} // {eventConfig.modeLabel}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
