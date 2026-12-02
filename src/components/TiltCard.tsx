import { useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { useReducedMotionAndMobile } from '../hooks/useReducedMotion';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glowColor?: string;
}

export function TiltCard({
  children,
  className = '',
  maxTilt = 6,
  glowColor = 'rgba(155, 108, 255, 0.16)',
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<{
    transform: string;
    sheen: string;
    rimShadow: string;
  }>({
    transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
    sheen: 'transparent',
    rimShadow: 'none',
  });
  const { prefersReduced, isMobile } = useReducedMotionAndMobile();

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || isMobile || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - y) * maxTilt * 2;
    const shadowX = -(x - 0.5) * 18;
    const shadowY = -(y - 0.5) * 18;

    setStyle({
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015,1.015,1.015)`,
      sheen: `radial-gradient(380px circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, ${glowColor}, transparent 70%)`,
      rimShadow: `${shadowX.toFixed(1)}px ${shadowY.toFixed(1)}px 36px -12px rgba(53, 213, 255, 0.18)`,
    });
  };

  const handleLeave = () => {
    setStyle({
      transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
      sheen: 'transparent',
      rimShadow: 'none',
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: style.transform,
        transformStyle: 'preserve-3d',
        boxShadow: style.rimShadow,
      }}
      className={`relative transition-[transform,box-shadow] duration-200 ease-out will-change-transform ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{ background: style.sheen }}
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
