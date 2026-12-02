import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { BrainCircuit, Calendar, Cloud, Database, Terminal } from 'lucide-react';
import { INTERNSHIPS } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';

const domainMeta = {
  cloud: {
    icon: Cloud,
    badge: 'Cloud Infrastructure',
    color: 'text-[#8AE8FF] border-[#35D5FF]/35 bg-[#35D5FF]/10',
  },
  data: {
    icon: Database,
    badge: 'Data Science',
    color: 'text-[#35D5FF] border-[#35D5FF]/35 bg-[#35D5FF]/12',
  },
  ai: {
    icon: BrainCircuit,
    badge: 'Artificial Intelligence',
    color: 'text-[#C8B2FF] border-[#9B6CFF]/40 bg-[#9B6CFF]/15',
  },
};

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative z-10 scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Internship Experience"
          title="Learning Through Experience."
          subtitle="Five internships progressing chronologically from AWS cloud fundamentals to data science pipelines and applied artificial intelligence."
        />

        <div ref={containerRef} className="relative mt-12 pl-6 sm:pl-10">
          {/* Static background track */}
          <div
            className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-white/[0.08] sm:left-[19px]"
            aria-hidden="true"
          />

          {/* Scroll-triggered glowing progress line */}
          <motion.div
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute bottom-2 left-[11px] top-2 w-[2px] rounded-full bg-gradient-to-b from-[#35D5FF] via-[#9B6CFF] to-[#35D5FF] shadow-[0_0_16px_rgba(53,213,255,0.45)] sm:left-[19px]"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {INTERNSHIPS.map((item, idx) => {
              const meta = domainMeta[item.domain];
              const DomainIcon = meta.icon;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className="relative"
                >
                  {/* Timeline Node Dot */}
                  <span
                    className="absolute -left-[24px] top-6 flex h-6 w-6 items-center justify-center rounded-full border border-[#35D5FF]/60 bg-[#080B16] shadow-[0_0_16px_rgba(155,108,255,0.45)] sm:-left-[32px]"
                    aria-hidden="true"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#9B6CFF] to-[#35D5FF]" />
                  </span>

                  <div className="animated-border-card p-6 sm:p-7">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ${meta.color}`}
                          >
                            <DomainIcon className="h-3.5 w-3.5" />
                            <span>{meta.badge}</span>
                          </span>
                          <span className="text-xs text-[#6B7A99]">{item.mode}</span>
                        </div>

                        <h3 className="mt-3 font-display text-xl font-bold text-[#F8FAFF] sm:text-2xl">
                          {item.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-semibold text-[#C8B2FF]">
                          {item.organization}
                        </p>
                      </div>

                      <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-white/10 bg-[#080B16]/75 px-3.5 py-2 font-mono text-xs text-[#8AE8FF]">
                        <Calendar className="h-3.5 w-3.5 text-[#9B6CFF]" />
                        <span>{item.duration}</span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#9BA8C4]"
                        >
                          <Terminal className="mt-1 h-3.5 w-3.5 shrink-0 text-[#35D5FF]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.techTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#E0D4FF]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
