
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  Instagram,
  Linkedin,
} from 'lucide-react';
import { eventConfig } from '../data/eventData';
import { SectionHeader } from '../components/SectionHeader';

const socialIcons = {
  Instagram,
  LinkedIn: Linkedin,
};

export function Registration() {
  const { registration, contact, venue } = eventConfig;

  // Remove the two outdated checklist items
  const visibleRules = registration.rules.filter((rule) => {
    const normalizedRule = rule.toLowerCase();

    return (
      !normalizedRule.includes('original code built during the hackathon') &&
      !normalizedRule.includes('editable fee & team eligibility')
    );
  });

  // Gmail compose URL
  const getGmailComposeUrl = (subject) =>
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      contact.email
    )}&su=${encodeURIComponent(subject)}`;

  const organizerEmailUrl = getGmailComposeUrl(
    'HYP 8.0 Registration Inquiry'
  );

  const contactEmailUrl = getGmailComposeUrl(
    'HYP 8.0 General Inquiry'
  );

  return (
    <section
      id="register"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#111323] overflow-x-clip"
      style={{
        backgroundImage:
          'linear-gradient(180deg, #111323 0%, #241838 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Left: Instructions & CTA */}
          <div className="lg:col-span-7">
            <SectionHeader
              code="SEC // 10"
              kicker="Registration"
              title="Lock In Your"
              accentWord="Squad"
              stars={5}
              description="Ready to build across 24 hours with ~200 developers, designers, and engineers? Review the registration steps and checklist below."
            />

            {/* 3 Registration Steps */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {registration.instructions.map((item) => (
                <div
                  key={item.step}
                  className="bg-[#090A10]/90 border border-[#F3F1F5]/12 p-5"
                >
                  <div className="font-mono text-xs text-[#FF854A] tracking-[0.2em]">
                    STEP {item.step}
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-wide text-[#F3F1F5]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#A9A4B8]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Registration Buttons */}
            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={registration.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#FF854A] hover:bg-[#ff9866] text-[#090A10] font-display text-lg sm:text-xl font-extrabold uppercase tracking-[0.08em] px-8 py-4 clip-chamfer-btn transition-colors"
              >
                {registration.isPreviousEditionLink
                  ? `Open ${registration.platform} (Ref Link)`
                  : `Register on ${registration.platform}`}

                <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
              </a>

              <a
                href={organizerEmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#090A10] hover:bg-[#171A2E] text-[#F3F1F5] border border-[#F3F1F5]/18 hover:border-[#48C9E8]/60 font-display text-lg font-bold uppercase tracking-[0.08em] px-6 py-4 clip-chamfer-btn transition-colors"
              >
                <Mail className="w-4 h-4 text-[#48C9E8]" aria-hidden="true" />
                Ask Organizers
              </a>
            </div>
          </div>

          {/* Right: Summary & Contact Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 bg-[#090A10] border border-[#F3F1F5]/14 clip-chamfer-md overflow-hidden"
          >
            <div className="h-1.5 w-full bg-[#FF854A]" aria-hidden="true" />

            <div className="p-6 sm:p-7">
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#48C9E8]">
                // Event Briefing
              </div>

              <h3 className="mt-1 font-display text-3xl font-extrabold uppercase text-[#F3F1F5]">
                Checklist & Details
              </h3>

              {/* Updated Checklist */}
              <ul className="mt-5 space-y-3">
                {visibleRules.map((rule) => (
                  <li
                    key={rule}
                    className="flex items-start gap-2.5 text-sm text-[#F3F1F5]/90"
                  >
                    <Check
                      className="w-4 h-4 text-[#FF854A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>

              {/* Registration Fees */}
              <div className="mt-5 p-3.5 bg-[#111323] border-l-2 border-[#7651A3] text-xs leading-relaxed text-[#A9A4B8]">
                {registration.feesNote}
              </div>

              {/* Contact Information */}
              <div className="mt-6 pt-5 border-t border-[#F3F1F5]/10 space-y-3">
                <a
                  href={contactEmailUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-[#F3F1F5] hover:text-[#FF854A] transition-colors"
                >
                  <Mail
                    className="w-4 h-4 text-[#48C9E8] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="break-all">{contact.email}</span>
                </a>

                <div className="flex items-start gap-2.5 text-sm text-[#A9A4B8]">
                  <MapPin
                    className="w-4 h-4 text-[#FF854A] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />

                  <span>
                    {venue.block} · {venue.institution}
                    <br />
                    {venue.address}
                  </span>
                </div>

                {/* Social Media Links */}
                <div className="pt-2 flex flex-wrap gap-2">
                  {contact.socials.map((social) => {
                    const Icon = socialIcons[social.label] || ArrowUpRight;

                    return (
                      <a
                        key={social.label}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3 py-2 bg-[#111323] border border-[#F3F1F5]/12 hover:border-[#E94B91]/60 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F3F1F5] transition-colors"
                      >
                        <Icon
                          className="w-3.5 h-3.5 text-[#E94B91]"
                          aria-hidden="true"
                        />
                        {social.label}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
