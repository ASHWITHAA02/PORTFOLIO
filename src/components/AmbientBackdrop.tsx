import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useReducedMotionAndMobile } from '../hooks/useReducedMotion';

export function AmbientBackdrop() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const { prefersReduced, isMobile } = useReducedMotionAndMobile();
  const { scrollYProgress } = useScroll();
  const orbOneY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const orbTwoY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const orbThreeY = useTransform(scrollYProgress, [0, 1], [0, -110]);

  useEffect(() => {
    if (prefersReduced || isMobile) return;

    let rafId = 0;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let currentX = targetX;
    let currentY = targetY;

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(620px circle at ${currentX}px ${currentY}px, rgba(155, 108, 255, 0.095), rgba(53, 213, 255, 0.045) 40%, transparent 72%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReduced, isMobile]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle architectural grid */}
      <div className="absolute inset-0 bg-grid-subtle opacity-65" />

      {/* Scroll-linked Parallax Soft Ambient Orbs */}
      <motion.div
        style={prefersReduced ? undefined : { y: orbOneY }}
        className="absolute -left-44 -top-44 h-[540px] w-[540px] rounded-full bg-[#9B6CFF]/[0.12] blur-[140px]"
      />
      <motion.div
        style={prefersReduced ? undefined : { y: orbTwoY }}
        className="absolute -right-40 top-[18%] h-[480px] w-[480px] rounded-full bg-[#35D5FF]/[0.1] blur-[140px]"
      />
      <motion.div
        style={prefersReduced ? undefined : { y: orbThreeY }}
        className="absolute bottom-[-180px] left-[28%] h-[520px] w-[520px] rounded-full bg-[#9B6CFF]/[0.09] blur-[150px]"
      />

      {/* Cursor-following lighting */}
      {!prefersReduced && !isMobile && (
        <div ref={spotlightRef} className="fixed inset-0 transition-opacity duration-500" />
      )}
    </div>
  );
}
