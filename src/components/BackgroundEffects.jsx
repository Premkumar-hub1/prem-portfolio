import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export function BackgroundEffects() {
  const prefersReducedMotion = useReducedMotion();
  const [hasFinePointer, setHasFinePointer] = useState(false);

  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 28, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 28, mass: 0.5 });

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    setHasFinePointer(media.matches);

    if (!media.matches || prefersReducedMotion) return;

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [mouseX, mouseY, prefersReducedMotion]);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Animated futuristic grid */}
      <div className="absolute inset-0 bg-cyber-grid animate-grid-slow opacity-90" />

      {/* Radial vignette to fade grid edges cleanly */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, transparent 15%, var(--bg-primary) 88%)',
        }}
      />

      {/* Ambient top-left & bottom-right neon accents */}
      <div
        className="absolute -top-44 -left-44 h-[460px] w-[460px] rounded-full blur-[140px] opacity-20"
        style={{ background: 'var(--accent-neon)' }}
      />
      <div
        className="absolute top-[42%] -right-48 h-[420px] w-[420px] rounded-full blur-[150px] opacity-10"
        style={{ background: 'var(--accent-lime)' }}
      />

      {/* Abstract flowing vector wave patterns */}
      <svg
        className="absolute inset-x-0 top-0 h-[760px] w-full opacity-25"
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M-80 260C180 140 420 380 720 280C1020 180 1240 60 1520 210"
          stroke="url(#waveGrad1)"
          strokeWidth="1.25"
        />
        <path
          d="M-80 340C220 210 460 460 760 350C1060 240 1260 140 1520 290"
          stroke="url(#waveGrad2)"
          strokeWidth="1"
          strokeDasharray="6 8"
        />
        <defs>
          <linearGradient id="waveGrad1" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#39F27A" stopOpacity="0" />
            <stop offset="0.5" stopColor="#39F27A" stopOpacity="0.65" />
            <stop offset="1" stopColor="#B8F000" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="waveGrad2" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#B8F000" stopOpacity="0" />
            <stop offset="0.5" stopColor="#39F27A" stopOpacity="0.4" />
            <stop offset="1" stopColor="#39F27A" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Subtle mouse-following spotlight on desktop */}
      {hasFinePointer && !prefersReducedMotion && (
        <motion.div
          className="fixed top-0 left-0 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.08] blur-[80px]"
          style={{
            x: smoothX,
            y: smoothY,
            background: 'radial-gradient(circle, var(--accent-neon) 0%, transparent 70%)',
          }}
        />
      )}
    </div>
  );
}
