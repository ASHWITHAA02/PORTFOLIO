import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { SectionHeading } from '../components/SectionHeading';
import { TiltCard } from '../components/TiltCard';
import { ProjectVisual } from '../components/ProjectVisuals';
import { ProjectModal } from '../components/ProjectModal';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const flagship = PROJECTS[0];
  const secondaryProjects = PROJECTS.slice(1);

  return (
    <section id="projects" className="relative z-10 scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Featured Work"
          title="Projects Built with Data & Analytical Purpose."
          subtitle="Independent projects applying Python, exploratory analysis, classification modeling, and structured logic to education, healthcare, and predictive analytics."
        />

        {/* Flagship Asymmetric Bento Card (Project 01) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mt-10"
        >
          <TiltCard
            maxTilt={4}
            glowColor="rgba(53, 213, 255, 0.16)"
            className="glass-panel-elevated overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-[#35D5FF]/40 bg-[#35D5FF]/12 px-3 py-1 font-mono text-xs font-semibold text-[#8AE8FF]">
                    PROJECT {flagship.number}
                  </span>
                  <span className="text-xs font-medium text-[#C8B2FF]">
                    {flagship.category}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-[#F8FAFF] sm:text-3xl">
                  {flagship.name}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#9BA8C4] sm:text-base">
                  {flagship.description}
                </p>

                {/* Contributions preview + expandable toggle */}
                <ul className="mt-5 space-y-2">
                  {(expandedIds[flagship.id]
                    ? flagship.contributions
                    : flagship.contributions.slice(0, 3)
                  ).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs text-[#9BA8C4] sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#35D5FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => toggleExpand(flagship.id)}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#35D5FF] transition hover:text-[#8AE8FF]"
                >
                  {expandedIds[flagship.id] ? (
                    <>
                      <span>Show Fewer Contributions</span>
                      <ChevronUp className="h-3.5 w-3.5" />
                    </>
                  ) : (
                    <>
                      <span>Expand All {flagship.contributions.length} Contributions</span>
                      <ChevronDown className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>

                {/* Technologies */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {flagship.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-[#080B16]/70 px-3 py-1 font-mono text-xs text-[#E0D4FF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(flagship)}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#9B6CFF] to-[#35D5FF] px-5 py-2.5 text-xs font-semibold text-[#080B16] shadow-[0_8px_24px_rgba(53,213,255,0.28)] transition hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35D5FF]"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <ProjectVisual type={flagship.visualType} />
              </div>
            </div>
          </TiltCard>
        </motion.div>

        {/* Secondary Asymmetric Cards (Projects 02 & 03) */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {secondaryProjects.map((project, idx) => {
            const isEduverse = project.id === 'eduverse-lms';
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className={isEduverse ? 'lg:col-span-7' : 'lg:col-span-5'}
              >
                <TiltCard
                  maxTilt={5}
                  glowColor={
                    isEduverse
                      ? 'rgba(155, 108, 255, 0.18)'
                      : 'rgba(52, 211, 153, 0.15)'
                  }
                  className="animated-border-card flex h-full flex-col justify-between p-6 sm:p-7"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-[#9B6CFF]/35 bg-[#9B6CFF]/12 px-3 py-1 font-mono text-xs font-semibold text-[#C8B2FF]">
                        PROJECT {project.number}
                      </span>
                      <span className="text-xs font-medium text-[#9BA8C4]">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-[#F8FAFF] sm:text-2xl">
                      {project.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#9BA8C4]">
                      {project.description}
                    </p>

                    <div className="mt-5">
                      <ProjectVisual type={project.visualType} />
                    </div>

                    {/* Contributions */}
                    <ul className="mt-5 space-y-2">
                      {(expandedIds[project.id]
                        ? project.contributions
                        : project.contributions.slice(0, 2)
                      ).map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs text-[#9BA8C4]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#35D5FF]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {project.contributions.length > 2 && (
                      <button
                        type="button"
                        onClick={() => toggleExpand(project.id)}
                        className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#C8B2FF] transition hover:text-[#35D5FF]"
                      >
                        {expandedIds[project.id] ? (
                          <>
                            <span>Collapse Details</span>
                            <ChevronUp className="h-3.5 w-3.5" />
                          </>
                        ) : (
                          <>
                            <span>
                              +{project.contributions.length - 2} More Contributions
                            </span>
                            <ChevronDown className="h-3.5 w-3.5" />
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <div className="mt-6 border-t border-white/[0.08] pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-[#080B16]/70 px-2.5 py-1 font-mono text-[11px] text-[#E0D4FF]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#9B6CFF]/45 bg-[#9B6CFF]/15 px-4 py-2 text-xs font-semibold text-[#F8FAFF] transition hover:border-[#35D5FF]/60 hover:bg-[#35D5FF]/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35D5FF]"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#35D5FF]" />
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
