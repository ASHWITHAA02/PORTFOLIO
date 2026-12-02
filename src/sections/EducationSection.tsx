import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calendar, MapPin, Sparkles } from 'lucide-react';
import { EDUCATION_INFO } from '../data/portfolioData';

const AcademicCrystal3D = lazy(() => import('../components/three/AcademicCrystal3D'));

export function EducationSection() {
  return (
    <section id="education" className="relative z-10 py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="glass-panel-elevated relative overflow-hidden rounded-3xl p-6 sm:p-10"
        >
          {/* Ambient glow inside academic showcase */}
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#9B6CFF]/15 blur-[90px]"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            {/* 3D Academic Emblem */}
            <div className="flex justify-center md:col-span-4">
              <Suspense
                fallback={
                  <div className="h-52 w-52 animate-pulse rounded-full border border-[#9B6CFF]/20 bg-[#101626]" />
                }
              >
                <AcademicCrystal3D />
              </Suspense>
            </div>

            {/* Academic Details */}
            <div className="md:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#35D5FF]/30 bg-[#35D5FF]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8AE8FF]">
                <BookOpen className="h-3.5 w-3.5" />
                <span>Academic Foundation</span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-bold text-[#F8FAFF] sm:text-3xl">
                {EDUCATION_INFO.degree}
              </h2>

              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#9BA8C4]">
                <span className="inline-flex items-center gap-1.5 text-[#E0D4FF]">
                  <MapPin className="h-4 w-4 text-[#9B6CFF]" />
                  {EDUCATION_INFO.institution}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-[#35D5FF]" />
                  Graduation: {EDUCATION_INFO.graduation}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="rounded-2xl border border-[#9B6CFF]/35 bg-[#080B16]/75 px-4 py-2.5">
                  <div className="text-[11px] uppercase tracking-wider text-[#6B7A99]">
                    Current Standing
                  </div>
                  <div className="mt-0.5 font-display text-lg font-bold text-[#F8FAFF]">
                    CGPA: <span className="text-gradient-accent">{EDUCATION_INFO.cgpa}</span>
                  </div>
                </div>

                <div className="flex flex-1 flex-wrap gap-2">
                  {EDUCATION_INFO.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs text-[#9BA8C4]"
                    >
                      <Sparkles className="h-3 w-3 text-[#35D5FF]" />
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
