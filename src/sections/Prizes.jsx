import { motion } from 'framer-motion';
import { Trophy, Award, Medal } from 'lucide-react';
import { prizeTiers, prizesMeta, extraRewards } from '../data/eventData';
import { SectionHeader } from '../components/SectionHeader';

const tierAccent = {
  orange: {
    top: 'bg-[#FF854A]',
    border: 'border-[#FF854A]/65',
    iconWrap: 'bg-[#FF854A] text-[#090A10]',
    amount: 'text-[#FF854A]',
    badge: 'text-[#FF854A]',
    Icon: Trophy,
  },
  violet: {
    top: 'bg-[#7651A3]',
    border: 'border-[#7651A3]/55',
    iconWrap: 'bg-[#302047] text-[#F3F1F5] border border-[#7651A3]/60',
    amount: 'text-[#F3F1F5]',
    badge: 'text-[#b79be0]',
    Icon: Award,
  },
  cyan: {
    top: 'bg-[#48C9E8]',
    border: 'border-[#48C9E8]/45',
    iconWrap: 'bg-[#090A10] text-[#48C9E8] border border-[#48C9E8]/45',
    amount: 'text-[#48C9E8]',
    badge: 'text-[#48C9E8]',
    Icon: Medal,
  },
};

export function Prizes() {
  return (
    <section id="prizes" className="relative py-20 sm:py-24 lg:py-28 bg-[#111323]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeader
            code="SEC // 06"
            kicker="Prizes & Rewards"
            title="Compete For"
            accentWord="The Podium"
            description="Official HYP 8.0 prize pool and category awards will be announced soon. The structure below is ready to update from eventData.js."
          />

          <div className="shrink-0 bg-[#090A10] border border-[#FF854A]/45 px-5 py-3.5 clip-chamfer-sm">
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#A9A4B8]">
              HYP 8.0 Prize Pool
            </div>
            <div className="font-display text-3xl font-extrabold uppercase text-[#FF854A] leading-tight mt-0.5">
              {prizesMeta.totalLabel}
            </div>
          </div>
        </div>

        {/* Podium Grid (2nd - 1st - 3rd on desktop; 1st first on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-end">
          {prizeTiers.map((tier, idx) => {
            const style = tierAccent[tier.accent] || tierAccent.violet;
            const Icon = style.Icon;
            const mobileOrder =
              tier.rank === '01'
                ? 'order-1 md:order-2'
                : tier.rank === '02'
                  ? 'order-2 md:order-1'
                  : 'order-3 md:order-3';

            return (
              <motion.div
                key={tier.rank}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`${mobileOrder} relative bg-[#090A10] border ${style.border
                  } ${tier.featured ? 'md:-translate-y-4 md:pb-8' : ''} clip-chamfer-md overflow-hidden`}
              >
                <div className={`h-1.5 w-full ${style.top}`} aria-hidden="true" />
                <div className={`p-6 sm:p-7 ${tier.featured ? 'sm:p-8' : ''}`}>
                  <div className="flex items-start justify-between gap-3 mb-7">
                    <span
                      className={`inline-flex items-center justify-center w-12 h-12 ${style.iconWrap}`}
                    >
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </span>
                    <span className="font-display text-5xl font-extrabold leading-none text-[#F3F1F5]/14 tabular-nums">
                      #{tier.rank}
                    </span>
                  </div>

                  <div
                    className={`font-mono text-[11px] uppercase tracking-[0.18em] ${style.badge}`}
                  >
                    {tier.label}
                  </div>

                  <div
                    className={`mt-2 font-display font-extrabold uppercase leading-none ${tier.featured ? 'text-5xl sm:text-6xl' : 'text-4xl sm:text-5xl'
                      } ${style.amount}`}
                  >
                    {tier.amount}
                  </div>

                  <div className="mt-2 font-mono text-[11px] text-[#A9A4B8]">
                    {tier.prevRef}
                  </div>

                  <p className="mt-5 pt-4 border-t border-[#F3F1F5]/10 text-sm leading-relaxed text-[#A9A4B8]">
                    {tier.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Extra rewards band */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 border border-[#F3F1F5]/10 bg-[#090A10]">
          {extraRewards.map((reward, idx) => (
            <div
              key={reward.title}
              className={`p-5 sm:p-6 border-[#F3F1F5]/10 ${idx < 2 ? 'border-b md:border-b-0 md:border-r' : ''
                }`}
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#E94B91] mb-1.5">
                Perk // 0{idx + 1}
              </div>
              <h3 className="font-display text-xl font-bold uppercase tracking-wide text-[#F3F1F5]">
                {reward.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#A9A4B8] leading-relaxed">
                {reward.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
