import { lazy, Suspense, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Bot,
  Code2,
  Database,
  Download,
  Mail,
  Network,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from '../components/MagneticButton';
import { useReducedMotionAndMobile } from '../hooks/useReducedMotion';

const HeroCanvas3D = lazy(() => import('../components/three/HeroCanvas3D'));

export function HeroSection() {
  const { prefersReduced, isMobile } = useReducedMotionAndMobile();
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReduced || isMobile) return;
    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouseOffset({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [prefersReduced, isMobile]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Lazy-loaded 3D Geometric Scene & Mouse-Reactive Particles */}
      <Suspense fallback={null}>
        <HeroCanvas3D />
      </Suspense>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8">
        {/* LEFT COLUMN */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Availability Badge */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#35D5FF]/30 bg-[#101626]/80 px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#35D5FF] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#35D5FF]" />
            </span>
            <span className="text-xs font-medium tracking-wide text-[#E0D4FF]">
              {PROFILE.availabilityBadge}
            </span>
          </div>

          {/* Display Name */}
          <div className="mt-6">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#35D5FF] sm:text-sm">
              {PROFILE.firstName}
            </p>
            <p className="font-display text-2xl font-bold tracking-[0.14em] text-[#C8B2FF]/90 sm:text-3xl">
              {PROFILE.lastName}
            </p>
          </div>

          {/* Main Headline */}
          <h1 className="mt-3 font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#F8FAFF] sm:text-5xl lg:text-[3.55rem]">
            Turning Ideas Into{' '}
            <span className="text-gradient-brand">Intelligent Digital Experiences.</span>
          </h1>

          {/* Supporting Text */}
          <p className="mt-5 font-mono text-xs leading-relaxed text-[#8AE8FF]/90 sm:text-[13px]">
            {PROFILE.supportingLine}
          </p>

          {/* Introduction */}
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#9BA8C4] sm:text-base">
            {PROFILE.heroIntro}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticButton
              onClick={() => scrollToSection('projects')}
              className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#9B6CFF] to-[#35D5FF] px-6 py-3.5 text-sm font-semibold text-[#080B16] shadow-[0_12px_34px_rgba(155,108,255,0.34)] transition-all duration-300 hover:shadow-[0_16px_42px_rgba(53,213,255,0.42)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35D5FF]"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              href={PROFILE.resumePath}
              download={PROFILE.resumeDownloadName}
              className="inline-flex items-center gap-2.5 rounded-2xl border border-[#9B6CFF]/40 bg-[#101626]/85 px-6 py-3.5 text-sm font-semibold text-[#F8FAFF] backdrop-blur-md transition-all duration-300 hover:border-[#35D5FF]/60 hover:bg-[#161F36] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35D5FF]"
            >
              <Download className="h-4 w-4 text-[#35D5FF]" />
              <span>Download Resume</span>
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-[#C8B2FF] transition-all duration-200 hover:border-[#9B6CFF]/45 hover:bg-[#9B6CFF]/10 hover:text-[#F8FAFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35D5FF]"
            >
              <Mail className="h-3.5 w-3.5 text-[#9B6CFF]" />
              <span>Contact Me</span>
            </MagneticButton>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Photograph + Floating Interactive Tech Elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <div
            className="relative flex h-[430px] w-full max-w-[440px] items-center justify-center sm:h-[480px]"
            style={{
              transformStyle: 'preserve-3d',
              transform:
                prefersReduced || isMobile
                  ? undefined
                  : `perspective(1200px) rotateY(${(mouseOffset.x * 5).toFixed(2)}deg) rotateX(${(-mouseOffset.y * 5).toFixed(2)}deg)`,
            }}
          >
            {/* Soft Violet & Cyan Glow Halo (Deep Z layer) */}
            <div
              className="pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-tr from-[#9B6CFF]/35 via-[#35D5FF]/20 to-transparent blur-[70px] sm:h-80 sm:w-80"
              style={{
                transform: `translate3d(${mouseOffset.x * -14}px, ${mouseOffset.y * -14}px, -40px)`,
              }}
              aria-hidden="true"
            />

            {/* Outer & Inner 3D Orbit Rings */}
            <div
              className="pointer-events-none absolute h-[300px] w-[300px] rounded-full border border-dashed border-[#9B6CFF]/25 sm:h-[355px] sm:w-[355px]"
              style={{ transform: 'translateZ(-15px)' }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute hidden h-[395px] w-[395px] rounded-full border border-[#35D5FF]/15 sm:block"
              style={{ transform: 'translateZ(-28px) rotateX(62deg)' }}
              aria-hidden="true"
            />

            {/* 3D Depth Asymmetric Glassmorphism Frame with Actual Uploaded Photograph */}
            <div
              className="relative z-10 transition-transform duration-200 ease-out"
              style={{
                transform:
                  prefersReduced || isMobile
                    ? undefined
                    : `translateZ(24px) rotateY(${(mouseOffset.x * 3.5).toFixed(2)}deg) rotateX(${(-mouseOffset.y * 3.5).toFixed(2)}deg)`,
              }}
            >
              <div className="glass-panel-elevated relative overflow-hidden rounded-[2.25rem] p-2.5 sm:rounded-[2.6rem] sm:p-3">
                <div className="relative h-64 w-56 overflow-hidden rounded-[1.85rem] bg-[#101626] sm:h-80 sm:w-[270px] sm:rounded-[2.1rem]">
                  <img
                    src={PROFILE.photoPath}
                    alt="Ashwithaa Sathish Kumar professional portrait"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B16]/55 via-transparent to-transparent" />
                </div>

                {/* Subtle integrated badge inside frame */}
                <div className="mt-2.5 flex items-center justify-between px-2 pb-1">
                  <div>
                    <div className="text-xs font-semibold text-[#F8FAFF]">B.E. CSE • 2027</div>
                    <div className="text-[11px] text-[#9BA8C4]">Coimbatore, India</div>
                  </div>
                  <span className="rounded-full border border-[#35D5FF]/35 bg-[#35D5FF]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#8AE8FF]">
                    CGPA 8.95
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Tech Element 1: Python Symbol (Top Left) */}
            <motion.div
              animate={prefersReduced ? undefined : { y: [-5, 5, -5] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                transform: `translate3d(${mouseOffset.x * 18}px, ${mouseOffset.y * 16}px, 46px)`,
              }}
              className="glass-panel absolute left-1 top-6 z-20 flex items-center gap-2 rounded-2xl border-[#35D5FF]/30 px-3 py-2 sm:left-0"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#35D5FF]/15 font-mono text-xs font-bold text-[#35D5FF]">
                py
              </span>
              <div className="text-[11px]">
                <div className="font-semibold text-[#F8FAFF]">Python</div>
                <div className="text-[#9BA8C4]">Pandas • NumPy</div>
              </div>
            </motion.div>

            {/* Floating Tech Element 2: AI Neural Network (Top Right) */}
            <motion.div
              animate={prefersReduced ? undefined : { y: [4, -6, 4] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                transform: `translate3d(${mouseOffset.x * -16}px, ${mouseOffset.y * 14}px, 52px)`,
              }}
              className="glass-panel absolute right-0 top-10 z-20 flex items-center gap-2 rounded-2xl border-[#9B6CFF]/35 px-3 py-2"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#9B6CFF]/20 text-[#C8B2FF]">
                <Network className="h-4 w-4" />
              </span>
              <div className="text-[11px]">
                <div className="font-semibold text-[#F8FAFF]">AI & ML</div>
                <div className="text-[#9BA8C4]">Classification</div>
              </div>
            </motion.div>

            {/* Floating Tech Element 3: SQL Database (Middle Left) */}
            <motion.div
              animate={prefersReduced ? undefined : { y: [5, -4, 5] }}
              transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                transform: `translate3d(${mouseOffset.x * 22}px, ${mouseOffset.y * -14}px, 38px)`,
              }}
              className="glass-panel absolute -left-2 bottom-28 z-20 hidden items-center gap-2 rounded-2xl border-white/15 px-3 py-2 sm:flex"
            >
              <Database className="h-4 w-4 text-[#35D5FF]" />
              <span className="font-mono text-[11px] font-medium text-[#F8FAFF]">SQL Queries</span>
            </motion.div>

            {/* Floating Tech Element 4: Data Visualization Chart (Bottom Right) */}
            <motion.div
              animate={prefersReduced ? undefined : { y: [-4, 6, -4] }}
              transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                transform: `translate3d(${mouseOffset.x * -20}px, ${mouseOffset.y * -16}px, 50px)`,
              }}
              className="glass-panel absolute bottom-2 right-1 z-20 rounded-2xl border-[#35D5FF]/30 px-3 py-2 sm:bottom-12 sm:right-0 sm:py-2.5"
            >
              <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#8AE8FF]">
                <BarChart3 className="h-3.5 w-3.5" />
                <span>EDA Visuals</span>
              </div>
              <div className="mt-1.5 flex items-end gap-1">
                <span className="h-2.5 w-1.5 rounded-sm bg-[#9B6CFF]/60" />
                <span className="h-4 w-1.5 rounded-sm bg-[#9B6CFF]/80" />
                <span className="h-3 w-1.5 rounded-sm bg-[#35D5FF]/70" />
                <span className="h-5 w-1.5 rounded-sm bg-[#35D5FF]" />
                <span className="h-3.5 w-1.5 rounded-sm bg-[#C8B2FF]" />
              </div>
            </motion.div>

            {/* Floating Tech Element 5: Floating Code Snippet (Bottom Left) */}
            <motion.div
              animate={prefersReduced ? undefined : { y: [3, -5, 3] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                transform: `translate3d(${mouseOffset.x * 14}px, ${mouseOffset.y * -18}px, 44px)`,
              }}
              className="glass-panel absolute bottom-2 left-1 z-20 flex items-center gap-2 rounded-xl border-[#9B6CFF]/30 px-3 py-1.5 font-mono text-[10px] text-[#C8B2FF] sm:bottom-4 sm:left-2"
            >
              <Code2 className="h-3.5 w-3.5 text-[#35D5FF]" />
              <span>df.dropna().fit()</span>
            </motion.div>

            {/* Floating Tech Element 6: AI Assistant Card (Top Center-Right) */}
            <motion.div
              animate={prefersReduced ? undefined : { y: [-3, 5, -3] }}
              transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                transform: `translate3d(${mouseOffset.x * -12}px, ${mouseOffset.y * 16}px, 40px)`,
              }}
              className="glass-panel absolute -top-2 right-14 z-20 hidden items-center gap-1.5 rounded-full border-[#9B6CFF]/35 px-3 py-1.5 text-[10px] font-medium text-[#F8FAFF] sm:flex"
            >
              <Bot className="h-3.5 w-3.5 text-[#9B6CFF]" />
              <span>AI Assistant Flow</span>
              <Sparkles className="h-3 w-3 text-[#35D5FF]" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Subtle Scroll-Down Indicator */}
      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll down to About section"
        className="group absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[11px] font-medium tracking-widest text-[#9BA8C4] transition-colors hover:text-[#F8FAFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35D5FF] rounded-lg px-2 py-1"
      >
        <span className="uppercase">Scroll</span>
        <motion.span
          animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4 text-[#35D5FF]" />
        </motion.span>
      </button>
    </section>
  );
}
