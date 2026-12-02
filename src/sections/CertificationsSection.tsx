import { motion } from 'framer-motion';
import { Award, BadgeCheck, Calendar } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { TiltCard } from '../components/TiltCard';

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative z-10 scroll-mt-24 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Certifications & Accreditations"
          title="Verified Learning Milestones."
          subtitle="Structured coursework, job simulations, and industry accreditations spanning data analytics, AI foundations, Python, and software practices."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => {
            const isCyan = cert.accent === 'cyan';
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={idx === 0 ? 'sm:col-span-2 lg:col-span-3' : ''}
              >
                <TiltCard
                  maxTilt={6}
                  glowColor={
                    isCyan
                      ? 'rgba(53, 213, 255, 0.16)'
                      : 'rgba(155, 108, 255, 0.18)'
                  }
                  className={`animated-border-card flex h-full flex-col justify-between p-6 ${
                    idx === 0 ? 'lg:flex-row lg:items-center lg:gap-6' : ''
                  }`}
                >
                  <div className={idx === 0 ? 'lg:flex lg:items-center lg:gap-4' : ''}>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                          isCyan
                            ? 'border-[#35D5FF]/35 bg-[#35D5FF]/12 text-[#35D5FF]'
                            : 'border-[#9B6CFF]/35 bg-[#9B6CFF]/15 text-[#C8B2FF]'
                        }`}
                      >
                        <Award className="h-5 w-5" />
                      </span>

                      <span
                        className={`inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-[#9BA8C4] ${
                          idx === 0 ? 'lg:hidden' : ''
                        }`}
                      >
                        <BadgeCheck className="h-3 w-3 text-[#35D5FF]" />
                        {cert.category}
                      </span>
                    </div>

                    <div className={idx === 0 ? 'mt-4 lg:mt-0' : 'mt-4'}>
                      <h3 className="font-display text-base font-bold leading-snug text-[#F8FAFF] sm:text-lg">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#C8B2FF]">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`mt-5 flex items-center gap-3 border-t border-white/[0.07] pt-3.5 font-mono text-xs text-[#9BA8C4] ${
                      idx === 0 ? 'lg:mt-0 lg:shrink-0 lg:border-t-0 lg:pt-0' : ''
                    }`}
                  >
                    {idx === 0 && (
                      <span className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-sans text-[10px] font-medium uppercase tracking-wider text-[#9BA8C4] lg:inline-flex">
                        <BadgeCheck className="h-3 w-3 text-[#35D5FF]" />
                        {cert.category}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-[#35D5FF]" />
                      <span>{cert.date}</span>
                    </span>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
