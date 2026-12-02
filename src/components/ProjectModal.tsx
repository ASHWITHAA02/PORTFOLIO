import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Layers, ArrowRight } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060D]/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-elevated relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-[#9BA8C4] transition hover:border-[#35D5FF]/50 hover:text-[#F8FAFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#35D5FF]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-3 flex flex-wrap items-center gap-2.5 pr-10">
              <span className="rounded-full border border-[#9B6CFF]/40 bg-[#9B6CFF]/15 px-3 py-1 font-mono text-xs font-medium text-[#C8B2FF]">
                PROJECT {project.number}
              </span>
              <span className="rounded-full border border-[#35D5FF]/30 bg-[#35D5FF]/10 px-3 py-1 text-xs font-medium text-[#8AE8FF]">
                {project.category}
              </span>
            </div>

            <h3
              id="project-modal-title"
              className="font-display text-2xl font-bold text-[#F8FAFF] sm:text-3xl"
            >
              {project.name}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#9BA8C4] sm:text-base">
              {project.description}
            </p>

            {/* Key Facts Grid */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/[0.07] bg-[#080B16]/65 px-4 py-3"
                >
                  <div className="text-[11px] font-medium uppercase tracking-wider text-[#6B7A99]">
                    {item.label}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#F8FAFF]">{item.value}</div>
                </div>
              ))}
            </div>

            {/* System Workflow */}
            <div className="mt-6">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C8B2FF]">
                <Layers className="h-3.5 w-3.5 text-[#35D5FF]" />
                <span>Workflow & Logic Flow</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {project.workflowSteps.map((step, idx) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-[#F8FAFF]">
                      <span className="mr-1.5 font-mono text-[#35D5FF]">{idx + 1}.</span>
                      {step}
                    </span>
                    {idx < project.workflowSteps.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#9B6CFF]" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Key Contributions */}
            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#C8B2FF]">
                Key Contributions
              </h4>
              <ul className="mt-3 space-y-2.5">
                {project.contributions.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#9BA8C4]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#35D5FF]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technologies */}
            <div className="mt-6 border-t border-white/[0.08] pt-5">
              <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#6B7A99]">
                Technologies & Concepts Applied
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#9B6CFF]/30 bg-[#9B6CFF]/10 px-3 py-1 font-mono text-xs text-[#E0D4FF]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
