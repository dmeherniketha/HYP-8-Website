import { Mail, MapPin, Instagram, Linkedin, Terminal } from 'lucide-react';
import { eventConfig, navItems } from '../data/eventData';
import { BrandMark } from './BrandMark';

export function Footer({ onOpenTerminal }) {
  const scrollTo = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#090A10] border-t border-[#F3F1F5]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => scrollTo(e, 'home')}
              aria-label="HYP 8.0 Home"
            >
              <BrandMark />
            </a>
            <p className="text-sm leading-relaxed text-[#A9A4B8] max-w-sm">
              {eventConfig.shortName} — {eventConfig.fullName}. The 24-hour flagship
              hackathon organized by {eventConfig.organizer} ({eventConfig.organizerShort}).
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              {eventConfig.contact.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex items-center justify-center w-9 h-9 bg-[#111323] border border-[#F3F1F5]/12 text-[#A9A4B8] hover:text-[#FF854A] hover:border-[#FF854A]/60 transition-colors"
                >
                  {s.label === 'Instagram' ? (
                    <Instagram className="w-4 h-4" />
                  ) : (
                    <Linkedin className="w-4 h-4" />
                  )}
                </a>
              ))}
              <button
                type="button"
                onClick={onOpenTerminal}
                aria-label="Open HHC Terminal"
                title="Open HHC Terminal"
                className="inline-flex items-center justify-center w-9 h-9 bg-[#111323] border border-[#F3F1F5]/12 text-[#48C9E8] hover:border-[#48C9E8]/60 transition-colors cursor-pointer"
              >
                <Terminal className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF854A] mb-4">
              Navigate
            </h3>
            <ul className="space-y-2">
              {navItems.slice(0, 5).map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => scrollTo(e, item.id)}
                    className="text-sm text-[#A9A4B8] hover:text-[#F3F1F5] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* More links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF854A] mb-4">
              Event
            </h3>
            <ul className="space-y-2">
              {navItems.slice(5).map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => scrollTo(e, item.id)}
                    className="text-sm text-[#A9A4B8] hover:text-[#F3F1F5] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#register"
                  onClick={(e) => scrollTo(e, 'register')}
                  className="text-sm text-[#FF854A] hover:text-[#ff9866] transition-colors"
                >
                  Register
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#FF854A] mb-4">
              Contact
            </h3>
            <div className="space-y-3 text-sm text-[#A9A4B8]">
              <a
                href={`mailto:${eventConfig.contact.email}`}
                className="flex items-center gap-2.5 text-[#F3F1F5] hover:text-[#FF854A] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#48C9E8] shrink-0" aria-hidden="true" />
                <span className="break-all">{eventConfig.contact.email}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF854A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{eventConfig.venue.institution}, {eventConfig.venue.address}</span>
              </div>
              <p className="pt-1 font-mono text-[11px] text-[#A9A4B8]/80">
                Tip: press <kbd className="px-1.5 py-0.5 border border-[#F3F1F5]/20 text-[#F3F1F5]">`</kbd> to open the HHC console.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#F3F1F5]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A9A4B8]">
          <p>
            © {new Date().getFullYear()} {eventConfig.shortName} · {eventConfig.organizer} ({eventConfig.organizerShort}). All rights reserved.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em]">
            Single-Source Config: <span className="text-[#48C9E8]">src/data/eventData.js</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
