import { lazy, Suspense, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  Database,
  Code2,
  BrainCircuit,
  Wrench,
  Sparkles,
  Info,
} from 'lucide-react';
import {
  AI_TOOLS_PLATFORMS,
  SKILL_CATEGORIES,
  type SkillItem,
} from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { TiltCard } from '../components/TiltCard';
import { AIToolLogo } from '../components/AIToolLogo';

const ConstellationCanvas3D = lazy(
  () => import('../components/three/ConstellationCanvas3D')
);

const categoryIcons: Record<string, typeof Code2> = {
  'ai-powered-dev': Sparkles,
  programming: Code2,
  'data-analytics': Database,
  'ai-ml': BrainCircuit,
  'dev-tools': Wrench,
};

export function SkillsEcosystemSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [inspectedSkill, setInspectedSkill] = useState<SkillItem>(
    SKILL_CATEGORIES[0].skills[0]
  );

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section
      id="skills"
      className="relative z-10 scroll-mt-24 overflow-hidden py-20 sm:py-28"
    >
      {/* Subtle 3D Node Constellation */}
      <Suspense fallback={null}>
        <ConstellationCanvas3D />
      </Suspense>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Technology Ecosystem"
            title="Capabilities Built Through Practice & Exploration."
            subtitle="Hover or select any technology node below to see how I apply it across data analytics, software builds, and AI-assisted workflows."
          />

          {/* Interactive Live Skill Usage Inspector */}
          <div className="glass-panel-elevated w-full rounded-2xl p-4 lg:max-w-md">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#35D5FF]">
              <Info className="h-3.5 w-3.5" />
              <span>How I Use: {inspectedSkill.name}</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#E0D4FF]">
              {inspectedSkill.usage}
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter skill categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 ${
              activeCategory === 'all'
                ? 'bg-gradient-to-r from-[#9B6CFF] to-[#35D5FF] text-[#080B16] shadow-[0_8px_24px_rgba(155,108,255,0.3)]'
                : 'border border-white/10 bg-[#101626]/70 text-[#9BA8C4] hover:border-[#9B6CFF]/40 hover:text-[#F8FAFF]'
            }`}
          >
            All Capabilities
          </button>

          {SKILL_CATEGORIES.map((cat) => {
            const Icon = categoryIcons[cat.id] || Cpu;
            const selected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                  selected
                    ? 'border border-[#35D5FF]/60 bg-[#35D5FF]/15 text-[#F8FAFF]'
                    : 'border border-white/10 bg-[#101626]/70 text-[#9BA8C4] hover:border-[#9B6CFF]/40 hover:text-[#F8FAFF]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 text-[#35D5FF]" />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Connected Category Constellation Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleCategories.map((category, idx) => {
            const Icon = categoryIcons[category.id] || Cpu;
            const isFeatured = category.featured && activeCategory === 'all';
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className={isFeatured ? 'md:col-span-2' : ''}
              >
                <div
                  className={`h-full rounded-3xl p-6 transition-all duration-300 ${
                    category.featured
                      ? 'glass-panel-elevated border-[#9B6CFF]/40'
                      : 'animated-border-card'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                          category.accent === 'cyan'
                            ? 'border-[#35D5FF]/35 bg-[#35D5FF]/12 text-[#35D5FF]'
                            : 'border-[#9B6CFF]/35 bg-[#9B6CFF]/15 text-[#C8B2FF]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-lg font-bold text-[#F8FAFF]">
                            {category.title}
                          </h3>
                          {category.featured && (
                            <span className="rounded-full border border-[#35D5FF]/35 bg-[#35D5FF]/12 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#8AE8FF]">
                              Core Advantage
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#9BA8C4]">{category.subtitle}</p>
                      </div>
                    </div>
                  </div>

                  {/* Interactive Skill Nodes */}
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => {
                      const active = inspectedSkill.id === skill.id;
                      return (
                        <button
                          key={skill.id}
                          type="button"
                          onMouseEnter={() => setInspectedSkill(skill)}
                          onFocus={() => setInspectedSkill(skill)}
                          onClick={() => setInspectedSkill(skill)}
                          className={`group relative rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35D5FF] ${
                            active
                              ? 'border-[#35D5FF]/65 bg-gradient-to-r from-[#9B6CFF]/25 to-[#35D5FF]/20 text-[#F8FAFF] shadow-[0_0_20px_rgba(53,213,255,0.22)]'
                              : 'border-white/10 bg-[#080B16]/60 text-[#C8B2FF] hover:border-[#9B6CFF]/50 hover:bg-[#9B6CFF]/10 hover:text-[#F8FAFF]'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span
                              className={`h-1.5 w-1.5 rounded-full transition-colors ${
                                active
                                  ? 'bg-[#35D5FF]'
                                  : 'bg-[#9B6CFF]/70 group-hover:bg-[#35D5FF]'
                              }`}
                            />
                            {skill.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dedicated AI Tools & Platforms Cards */}
        <div className="mt-14">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-xl font-bold text-[#F8FAFF] sm:text-2xl">
                AI Tools & Platforms
              </h3>
              <p className="mt-1 text-xs text-[#9BA8C4] sm:text-sm">
                Daily AI partners used for ideation, structured coding workflows, debugging, and rapid prototyping.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {AI_TOOLS_PLATFORMS.map((tool, idx) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <TiltCard
                  maxTilt={8}
                  glowColor="rgba(53, 213, 255, 0.16)"
                  className="glass-panel group h-full rounded-2xl p-4 transition-all duration-300 hover:border-[#35D5FF]/40"
                >
                  <div className="flex items-center gap-3">
                    <div className="transition-transform duration-300 group-hover:scale-110">
                      <AIToolLogo brandKey={tool.brandKey} />
                    </div>
                    <div>
                      <div className="font-display text-sm font-bold text-[#F8FAFF]">
                        {tool.name}
                      </div>
                      <div className="text-[11px] text-[#35D5FF]">{tool.role}</div>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#9BA8C4]">
                    {tool.usage}
                  </p>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
