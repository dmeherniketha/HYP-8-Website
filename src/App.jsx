import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { navItems } from './data/eventData';
import { Navbar } from './components/Navbar';
import { HudDivider } from './components/HudDivider';
import { ScrollToTop } from './components/ScrollToTop';
import { TerminalModal } from './components/TerminalModal';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Domains } from './sections/Domains';
import { Challenge } from './sections/Challenge';
import { Schedule } from './sections/Schedule';
import { Prizes } from './sections/Prizes';
import { Crew } from './sections/Crew';
import { Sponsors } from './sections/Sponsors';
import { Faq } from './sections/Faq';
import { Registration } from './sections/Registration';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [terminalOpen, setTerminalOpen] = useState(false);

  // Active section scroll spy
  useEffect(() => {
    const ids = [...navItems.map((i) => i.id), 'register'];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Keyboard shortcut for hidden terminal Easter egg (` or Ctrl/Cmd+K, Esc to close)
  useEffect(() => {
    const onKeyDown = (e) => {
      const target = e.target;
      const isEditable =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if (e.key === 'Escape' && terminalOpen) {
        setTerminalOpen(false);
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
        return;
      }

      if (!isEditable && e.key === '`') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [terminalOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#090A10] text-[#F3F1F5] flex flex-col">
        {/* Subtle editorial grain texture */}
        <div className="grain-overlay" aria-hidden="true" />

        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2 focus:bg-[#FF854A] focus:text-[#090A10] focus:font-mono focus:text-xs focus:uppercase"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          onOpenTerminal={() => setTerminalOpen(true)}
        />

        <main id="main-content" className="flex-1">
          <Hero />
          <HudDivider from="#090A10" to="#111323" />
          <About />
          <HudDivider from="#111323" to="#090A10" flip />
          <Domains />
          <HudDivider from="#090A10" to="#111323" />
          <Challenge />
          <HudDivider from="#111323" to="#090A10" flip />
          <Schedule />
          <HudDivider from="#090A10" to="#111323" />
          <Prizes />
          <HudDivider from="#111323" to="#090A10" flip />
          <Crew />
          <HudDivider from="#090A10" to="#111323" />
          <Sponsors />
          <HudDivider from="#111323" to="#090A10" flip />
          <Faq />
          <HudDivider from="#090A10" to="#111323" />
          <Registration />
        </main>

        <Footer onOpenTerminal={() => setTerminalOpen(true)} />
        <ScrollToTop />
        <TerminalModal
          open={terminalOpen}
          onClose={() => setTerminalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
