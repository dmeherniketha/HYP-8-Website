
import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram } from 'lucide-react';
import { crewMembers } from '../data/eventData';
import { SectionHeader } from '../components/SectionHeader';

const accentBar = {
  orange: 'border-t-[#FF854A]',
  violet: 'border-t-[#7651A3]',
  cyan: 'border-t-[#48C9E8]',
  magenta: 'border-t-[#E94B91]',
};

const accentText = {
  orange: 'text-[#FF854A]',
  violet: 'text-[#b79be0]',
  cyan: 'text-[#48C9E8]',
  magenta: 'text-[#E94B91]',
};

export function Crew() {
  return (
    <section
      id="crew"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#090A10] hud-grid-bg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeader
            code="SEC // 07"
            kicker="Our Crew"
            title="Meet The"
            accentWord="Organizers"
            description="The HITAM Hackathon Club team behind the planning, engineering, logistics, and execution of Hack Your Path."
          />

          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A9A4B8] border border-[#F3F1F5]/12 bg-[#111323] px-3.5 py-2 self-start">
            Roster Size: <span className="text-[#F3F1F5]">{crewMembers.length}</span> Members
          </div>
        </div>

        {/* Organizer Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {crewMembers.map((member, idx) => (
            <motion.article
              key={`${member.name}-${idx}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: (idx % 4) * 0.05 }}
              className={`bg-[#111323] border border-[#F3F1F5]/10 border-t-2 ${accentBar[member.accent] || accentBar.violet
                } p-5 flex flex-col`}
            >
              <div className="flex items-center gap-3.5 mb-4">
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={member.name}
                    loading="lazy"
                    className="w-24 h-24 object-cover border border-[#F3F1F5]/15 shrink-0"
                  />
                ) : (
                  <div
                    className="w-12 h-12 bg-[#090A10] border border-[#F3F1F5]/14 flex items-center justify-center font-display text-lg font-extrabold tracking-wider text-[#F3F1F5] shrink-0"
                    aria-hidden="true"
                  >
                    {member.initials}
                  </div>
                )}

                <div className="min-w-0">
                  <h3 className="font-display text-xl font-bold uppercase tracking-wide text-[#F3F1F5] truncate">
                    {member.name}
                  </h3>

                  <div
                    className={`font-mono text-[10px] uppercase tracking-[0.14em] ${accentText[member.accent] || accentText.violet
                      }`}
                  >
                    {member.role}
                  </div>
                </div>
              </div>

              <p className="text-sm text-[#A9A4B8] leading-relaxed flex-1">
                {member.bio}
              </p>

              {/* Social Media Links */}
              <div className="mt-4 pt-3.5 border-t border-[#F3F1F5]/8 flex items-center gap-3">
                {member.socials?.linkedin && (
                  <a
                    href={member.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="text-[#A9A4B8] hover:text-[#48C9E8] transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}

                {member.socials?.github && (
                  <a
                    href={member.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on GitHub`}
                    className="text-[#A9A4B8] hover:text-[#F3F1F5] transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}

                {member.socials?.instagram && (
                  <a
                    href={member.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on Instagram`}
                    className="text-[#A9A4B8] hover:text-[#E94B91] transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}
