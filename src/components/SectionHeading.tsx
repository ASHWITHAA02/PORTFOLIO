import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-[#9B6CFF]/30 bg-[#9B6CFF]/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C8B2FF] ${
          isCenter ? 'mx-auto' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#35D5FF]" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8FAFF] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3.5 text-sm leading-relaxed text-[#9BA8C4] sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
