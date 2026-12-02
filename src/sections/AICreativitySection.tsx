import { lazy, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bug,
  Code2,
  Compass,
  Layers,
  Lightbulb,
  Rocket,
  Search,
  Sparkles,
  Terminal,
  Wand2,
  Workflow,
} from 'lucide-react';
import { AI_CREATIVITY_DATA } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { TiltCard } from '../components/TiltCard';

const PipelineOrbit3D = lazy(() => import('../components/three/PipelineOrbit3D'));

const stageIcons = [Lightbulb, Sparkles, Code2, Bug, Rocket];
const capabilityIcons = [Code2, Wand2, Search, Workflow, Layers, Bug];

export function AICreativitySection() {
  const [activeStage, setActiveStage] = useState(0);

  return (
    <section id="ai-creativity" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="glass-panel-elevated relative overflow-hidden rounded-[2rem] p-6 sm:p-10 lg:p-12">
          {/* Subtle decorative glows */}
          <div
            className="pointer-events-none absolute -left-28 top-0 h-72 w-72 rounded-full bg-[#35D5FF]/12 blur-[100px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-28 bottom-0 h-72 w-72 rounded-full bg-[#9B6CFF]/15 blur-[100px]"
            aria-hidden="true"
          />

          {/* Floating AI capability accents around header */}
          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="AI & Digital Creativity"
              title={AI_CREATIVITY_DATA.heading}
              subtitle={AI_CREATIVITY_DATA.description}
            />

            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:justify-end">
              <Suspense fallback={null}>
                <PipelineOrbit3D activeStage={activeStage} />
              </Suspense>
              <div className="flex flex-wrap gap-2 lg:flex-col lg:items-end">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#9B6CFF]/35 bg-[#9B6CFF]/12 px-3 py-1.5 font-mono text-[11px] text-[#E0D4FF]">
                  <Terminal className="h-3.5 w-3.5 text-[#35D5FF]" />
                  Human-Led Architecture
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#35D5FF]/35 bg-[#35D5FF]/10 px-3 py-1.5 font-mono text-[11px] text-[#8AE8FF]">
                  <Compass className="h-3.5 w-3.5 text-[#9B6CFF]" />
                  AI-Accelerated Execution
                </span>
              </div>
            </div>
          </div>

          {/* Interactive 5-Stage Visual Workflow */}
          <div className="relative mt-10 rounded-2xl border border-white/[0.08] bg-[#080B16]/75 p-5 sm:p-7">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#6B7A99]">
                Interactive Build Pipeline — Click or Hover a Stage
              </span>
              <span className="font-mono text-[11px] text-[#35D5FF]">
                Stage {AI_CREATIVITY_DATA.pipeline[activeStage].step} / 05
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {AI_CREATIVITY_DATA.pipeline.map((stage, idx) => {
                const Icon = stageIcons[idx];
                const isActive = activeStage === idx;
                return (
                  <div key={stage.id} className="relative flex items-center">
                    <button
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      onMouseEnter={() => setActiveStage(idx)}
                      className={`group flex h-full w-full flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35D5FF] ${
                        isActive
                          ? 'border-[#35D5FF]/65 bg-gradient-to-br from-[#9B6CFF]/20 via-[#101626] to-[#35D5FF]/15 shadow-[0_12px_30px_rgba(53,213,255,0.16)]'
                          : 'border-white/[0.08] bg-[#101626]/60 hover:border-[#9B6CFF]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                            isActive
                              ? 'border-[#35D5FF]/50 bg-[#35D5FF]/15 text-[#35D5FF]'
                              : 'border-white/10 bg-white/[0.04] text-[#C8B2FF]'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="font-mono text-[11px] text-[#6B7A99]">
                          {stage.step}
                        </span>
                      </div>

                      <div className="mt-4">
                        <div className="font-display text-xs font-bold tracking-wider text-[#F8FAFF]">
                          {stage.title}
                        </div>
                        <p className="mt-1.5 text-[11px] leading-relaxed text-[#9BA8C4]">
                          {stage.summary}
                        </p>
                      </div>
                    </button>

                    {idx < AI_CREATIVITY_DATA.pipeline.length - 1 && (
                      <ArrowRight
                        className="mx-1 hidden h-4 w-4 shrink-0 text-[#9B6CFF]/70 lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 6 Practical Capability Cards */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {AI_CREATIVITY_DATA.capabilities.map((cap, idx) => {
              const Icon = capabilityIcons[idx % capabilityIcons.length];
              return (
                <motion.div
                  key={cap.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                >
                  <TiltCard
                    maxTilt={5}
                    glowColor="rgba(155, 108, 255, 0.14)"
                    className="h-full rounded-2xl border border-white/[0.08] bg-[#080B16]/60 p-5 transition-colors hover:border-[#9B6CFF]/40"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#9B6CFF]/30 bg-[#9B6CFF]/12 text-[#C8B2FF]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-sm font-bold text-[#F8FAFF]">
                        {cap.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[#9BA8C4]">
                      {cap.detail}
                    </p>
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
