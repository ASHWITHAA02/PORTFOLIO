import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Briefcase, FolderGit2, GraduationCap } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { TiltCard } from '../components/TiltCard';
import { useReducedMotionAndMobile } from '../hooks/useReducedMotion';

function AnimatedCounter({
  value,
  decimals,
  suffix,
}: {
  value: number;
  decimals: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const { prefersReduced } = useReducedMotionAndMobile();
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!inView || prefersReduced) return;

    const duration = 1100;
    const start = performance.now();
    let rafId = 0;

    const frame = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = value * eased;
      setDisplay(current.toFixed(decimals));
      if (progress < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        setDisplay(value.toFixed(decimals));
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, decimals, prefersReduced]);

  const renderedValue = prefersReduced ? value.toFixed(decimals) : display;

  return (
    <span ref={ref}>
      {renderedValue}
      {suffix}
    </span>
  );
}

const statIcons = [Award, Briefcase, FolderGit2, GraduationCap];

export function AboutSection() {
  return (
    <section id="about" className="relative z-10 scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: Story */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="About Me"
              title={ABOUT_CONTENT.heading}
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 space-y-4 text-sm leading-relaxed text-[#9BA8C4] sm:text-base"
            >
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </motion.div>
          </div>

          {/* Right: 4 Animated Statistic Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6 lg:pt-8">
            {ABOUT_CONTENT.stats.map((stat, idx) => {
              const Icon = statIcons[idx % statIcons.length];
              return (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                >
                  <TiltCard
                    maxTilt={7}
                    glowColor={idx % 2 === 0 ? 'rgba(155, 108, 255, 0.2)' : 'rgba(53, 213, 255, 0.18)'}
                    className="animated-border-card h-full p-6"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                          idx % 2 === 0
                            ? 'border-[#9B6CFF]/35 bg-[#9B6CFF]/15 text-[#C8B2FF]'
                            : 'border-[#35D5FF]/35 bg-[#35D5FF]/12 text-[#35D5FF]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-widest text-[#6B7A99]">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="mt-5 font-display text-3xl font-bold tracking-tight text-[#F8FAFF] sm:text-4xl">
                      <AnimatedCounter
                        value={stat.numericValue}
                        decimals={stat.decimals}
                        suffix={stat.suffix}
                      />
                    </div>
                    <div className="mt-1.5 text-sm font-semibold text-[#E0D4FF]">
                      {stat.label}
                    </div>
                    <p className="mt-1 text-xs text-[#9BA8C4]">{stat.detail}</p>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
