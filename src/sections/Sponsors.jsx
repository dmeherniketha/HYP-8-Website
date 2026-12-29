
import { motion } from 'framer-motion';
import { Mail, ArrowUpRight, Plus } from 'lucide-react';
import {
  sponsorSlots,
  previousPartnersRef,
  eventConfig,
} from '../data/eventData';
import { SectionHeader } from '../components/SectionHeader';

// Change to true when you are ready to display sponsor slots.
const SHOW_SPONSOR_SLOTS = false;

export function Sponsors() {
  const visiblePartners = previousPartnersRef.filter(
    (partner) =>
      partner.name.toLowerCase().includes('unstop')
  );

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    eventConfig.contact.email
  )}&su=${encodeURIComponent('HYP 8.0 Partnership Inquiry')}`;

  return (
    <section
      id="sponsors"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#111323]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          code="SEC // 08"
          kicker="Sponsors & Partners"
          title="Backing The"
          accentWord="Build"
          description="Sponsorship and partnership slots for HYP 8.0 are currently open. No unconfirmed logos are listed here—drop in verified partner assets inside src/data/eventData.js once confirmed."
        />

        {/* Open Sponsor Slots - Hidden until sponsors are confirmed */}
        {SHOW_SPONSOR_SLOTS && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
            {sponsorSlots.map((slot, idx) => (
              <motion.div
                key={slot.code}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="bg-[#090A10] border border-dashed border-[#F3F1F5]/20 p-6 flex flex-col justify-between min-h-[210px]"
              >
                <div>
                  <div className="flex items-center justify-end gap-2 mb-5">
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.14em] uppercase px-2 py-0.5 bg-[#302047] text-[#F3F1F5] border border-[#7651A3]/50">
                      <Plus className="w-3 h-3" aria-hidden="true" />
                      {slot.status}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-extrabold uppercase tracking-wide text-[#F3F1F5]">
                    {slot.tier}
                  </h3>

                  <p className="mt-2 text-sm text-[#A9A4B8] leading-relaxed">
                    {slot.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Organized By & Registration Platform */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 border border-[#F3F1F5]/12 bg-[#090A10]">

          <div className="lg:col-span-4 p-6 border-b lg:border-b-0 lg:border-r border-[#F3F1F5]/12 flex flex-col justify-center">
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#48C9E8]">
              Organized By
            </span>

            <h3 className="mt-1 font-display text-2xl font-extrabold uppercase text-[#F3F1F5]">
              {eventConfig.organizer}
            </h3>

            <p className="mt-1 text-xs text-[#A9A4B8]">
              Student-driven technical community at HITAM, Hyderabad.
            </p>
          </div>

          <div className="lg:col-span-8 p-6">
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#A9A4B8] mb-4">
              Registration Platform
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {visiblePartners.map((partner) => (
                <div
                  key={partner.name}
                  className="bg-[#111323] border border-[#F3F1F5]/10 px-4 py-3.5"
                >
                  <div className="font-display text-lg font-bold uppercase tracking-wide text-[#F3F1F5]">
                    {partner.name}
                  </div>

                  <div className="font-mono text-[10px] text-[#A9A4B8] mt-1">
                    Registration Platform
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Partner CTA */}
        <div className="mt-8 bg-[#302047]/45 border border-[#7651A3]/55 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5 clip-chamfer-sm">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-[#F3F1F5]">
              Interested In Partnering With HYP 8.0?
            </h3>

            <p className="mt-1 text-sm sm:text-base text-[#A9A4B8]">
              Reach out to HITAM Hackathon Club for sponsorship decks, mentoring, or community partnerships.
            </p>
          </div>

          <a
            href={gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-2 bg-[#FF854A] hover:bg-[#ff9866] text-[#090A10] font-display text-base font-extrabold uppercase tracking-[0.08em] px-6 py-3 clip-chamfer-btn transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            Partner With Us
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
