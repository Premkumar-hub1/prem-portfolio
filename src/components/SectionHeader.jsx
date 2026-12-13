import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function SectionHeader({ eyebrow, headingLead, headingAccent, subtitle, align = 'left' }) {
  const prefersReducedMotion = useReducedMotion();
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 ${isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium tracking-[0.18em] uppercase ${
          isCentered ? 'mx-auto' : ''
        }`}
        style={{
          borderColor: 'var(--border-subtle)',
          backgroundColor: 'rgba(57, 242, 122, 0.06)',
          color: 'var(--accent-neon)',
        }}
      >
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: 'var(--accent-neon)' }}
        />
        {eyebrow}
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
        {headingLead}{' '}
        <span
          className="font-serif-italic font-normal"
          style={{ color: 'var(--accent-neon)' }}
        >
          {headingAccent}
        </span>
      </h2>

      {subtitle && (
        <p
          className="mt-4 text-base leading-relaxed sm:text-lg"
          style={{ color: 'var(--text-secondary)' }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
