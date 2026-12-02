import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      {/* Subtle full-width journey progress indicator */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: 'left' }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] bg-gradient-to-r from-[#9B6CFF] via-[#35D5FF] to-[#C8B2FF]"
        aria-hidden="true"
      />
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'glass-panel-elevated shadow-[0_16px_44px_rgba(8,11,22,0.75)]'
            : 'glass-panel border-white/[0.06] bg-[#080B16]/55'
        }`}
      >
        {/* Monogram / Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35D5FF] rounded-lg"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#9B6CFF]/40 bg-gradient-to-br from-[#9B6CFF]/25 to-[#35D5FF]/15 font-display text-sm font-bold tracking-tight text-[#F8FAFF] transition-transform duration-300 group-hover:scale-105">
            AS
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-wide text-[#F8FAFF] sm:inline-block">
            Ashwithaa<span className="text-[#35D5FF]">.</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative rounded-xl px-3 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35D5FF] ${
                    isActive
                      ? 'text-[#F8FAFF]'
                      : 'text-[#9BA8C4] hover:text-[#F8FAFF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-[#9B6CFF]/35 bg-gradient-to-r from-[#9B6CFF]/20 to-[#35D5FF]/15"
                    />
                  )}
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-[#9B6CFF] to-[#35D5FF]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeDownloadName}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#35D5FF]/35 bg-[#35D5FF]/10 px-3 py-1.5 text-xs font-semibold text-[#F8FAFF] transition-all duration-200 hover:border-[#35D5FF]/65 hover:bg-[#35D5FF]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35D5FF]"
          >
            <Download className="h-3.5 w-3.5 text-[#35D5FF]" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#F8FAFF] transition hover:border-[#9B6CFF]/40 lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35D5FF]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="glass-panel-elevated mx-auto mt-2 max-w-6xl rounded-2xl p-3 lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`block rounded-xl px-3 py-2.5 text-center text-sm font-medium transition ${
                        isActive
                          ? 'border border-[#9B6CFF]/40 bg-gradient-to-r from-[#9B6CFF]/20 to-[#35D5FF]/15 text-[#F8FAFF]'
                          : 'text-[#9BA8C4] hover:bg-white/[0.04] hover:text-[#F8FAFF]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
