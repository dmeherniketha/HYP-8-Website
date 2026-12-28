import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, ArrowUpRight } from 'lucide-react';
import { navItems, eventConfig } from '../data/eventData';
import { BrandMark } from './BrandMark';

export function Navbar({ activeSection, onOpenTerminal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#090A10]/94 border-b border-[#F3F1F5]/10 backdrop-blur-md'
          : 'bg-[#090A10]/70 border-b border-[#F3F1F5]/5 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="shrink-0"
          aria-label="HYP 8.0 Home"
        >
          <BrandMark />
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`relative px-2.5 xl:px-3 py-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors ${
                  isActive
                    ? 'text-[#F3F1F5]'
                    : 'text-[#A9A4B8] hover:text-[#F3F1F5]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    className="absolute left-2.5 right-2.5 bottom-0.5 h-[2px] bg-[#FF854A]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenTerminal}
            className="hidden sm:inline-flex items-center justify-center w-9 h-9 border border-[#F3F1F5]/14 bg-[#111323] text-[#48C9E8] hover:border-[#48C9E8]/60 hover:text-[#F3F1F5] transition-colors cursor-pointer"
            title="Open HHC Terminal (`)"
            aria-label="Open HHC Terminal"
          >
            <Terminal className="w-4 h-4" />
          </button>

          <a
            href="#register"
            onClick={(e) => handleNavClick(e, 'register')}
            className="hidden sm:inline-flex items-center gap-1.5 bg-[#FF854A] hover:bg-[#ff9866] text-[#090A10] font-display text-sm font-extrabold tracking-[0.08em] uppercase px-4 py-2.5 clip-chamfer-btn transition-colors"
          >
            {eventConfig.registration.ctaLabel}
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-[#F3F1F5]/15 bg-[#111323] text-[#F3F1F5] hover:border-[#FF854A] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-x-0 top-16 sm:top-[72px] bottom-0 bg-[#090A10] border-t border-[#F3F1F5]/10 overflow-y-auto z-40"
          >
            <div className="px-5 py-6 flex flex-col gap-1">
              {navItems.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`flex items-center justify-between px-3 py-3.5 border-b border-[#F3F1F5]/8 transition-colors ${
                      isActive ? 'text-[#FF854A]' : 'text-[#F3F1F5]'
                    }`}
                  >
                    <span className="font-display text-2xl font-bold uppercase tracking-wide">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-[#A9A4B8]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </a>
                );
              })}

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href="#register"
                  onClick={(e) => handleNavClick(e, 'register')}
                  className="inline-flex items-center justify-center gap-2 bg-[#FF854A] text-[#090A10] font-display text-lg font-extrabold tracking-[0.08em] uppercase px-6 py-3.5 clip-chamfer-btn"
                >
                  {eventConfig.registration.ctaLabel}
                  <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenTerminal();
                  }}
                  className="inline-flex items-center justify-center gap-2 border border-[#48C9E8]/35 bg-[#111323] text-[#48C9E8] font-mono text-xs tracking-[0.16em] uppercase px-4 py-3 cursor-pointer"
                >
                  <Terminal className="w-4 h-4" />
                  Launch HHC Terminal
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
