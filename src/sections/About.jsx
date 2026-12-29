
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import aboutCollaboration from '../assets/about-collaboration.jpg';
import { eventConfig } from '../data/eventData';
import { SectionHeader } from '../components/SectionHeader';

export function About() {
  return (
    <section id="about" className="relative py-12 sm:py-16 lg:py-20 bg-[#111323]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Documentary photography column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <div className="relative border border-[#F3F1F5]/14 bg-[#090A10] clip-chamfer-md overflow-hidden">

              <div className="aspect-[4/3] relative">
                <img
                  src={aboutCollaboration}
                  alt="University students collaborating during a college hackathon"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-tr from-[#090A10]/65 via-transparent to-[#302047]/25"
                />
              </div>

              {/* Photograph caption */}
              <div className="px-4 py-3 border-t border-[#F3F1F5]/10 bg-[#090A10] flex items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase">

                <span className="text-[#FF854A]">
                  HYP 8.0 // The Build Experience
                </span>

                <span className="inline-flex items-center gap-1.5 text-[#A9A4B8]">
                  <MapPin
                    className="w-3.5 h-3.5 text-[#48C9E8]"
                    aria-hidden="true"
                  />
                  HITAM · Hyderabad
                </span>

              </div>
            </div>
          </motion.div>

          {/* Editorial copy column */}
          <div className="lg:col-span-6 order-1 lg:order-2">

            <SectionHeader
              code="SEC // 02"
              kicker="About The Event"
              title="Built For Serious"
              accentWord="Builders"
              description="HYP 8.0 (Hack Your Potential) marks the eighth edition of HITAM Hackathon Club's flagship 24-hour hackathon. Focused on practical engineering, rapid prototyping, and collaborative problem-solving, the event brings together approximately 200 students from HITAM and other colleges to develop innovative solutions to real-world challenges."
            />

            <div className="mt-7 space-y-4 border-l-2 border-[#302047] pl-5 text-[15px] leading-relaxed text-[#A9A4B8]">

              <p>
                <strong className="text-[#F3F1F5] font-semibold">
                  Purpose:
                </strong>{' '}
                Go beyond ideas and theory. Teams conceptualise, design,
                develop, test, and demonstrate working solutions, with
                mentorship and guidance throughout the 24-hour build experience.
              </p>

              <p>
                <strong className="text-[#F3F1F5] font-semibold">
                  Who Can Participate:
                </strong>{' '}
                Open to both{' '}
                <span className="text-[#F3F1F5]">
                  HITAM students
                </span>{' '}
                and{' '}
                <span className="text-[#F3F1F5]">
                  teams from external colleges
                </span>
                . Whether your interests lie in web development, AI,
                civic technology, or embedded systems, HYP 8.0 welcomes
                innovation across an{' '}
                <span className="text-[#FF854A] font-medium">
                  Open Theme
                </span>.
              </p>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
