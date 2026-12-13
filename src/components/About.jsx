import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BrainCircuit, Code2, Compass } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const HIGHLIGHT_ICONS = {
  'ai-ml': BrainCircuit,
  'problem-solving': Compass,
  'software-dev': Code2,
};

export function About() {
  const prefersReducedMotion = useReducedMotion();
  const { about, personal } = PORTFOLIO_DATA;

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={about.eyebrow}
          headingLead={about.headingLead}
          headingAccent={about.headingAccent}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Narrative Card */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4 text-base leading-relaxed sm:text-[17px]">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx} style={{ color: 'var(--text-secondary)' }}>
                  {paragraph}
                </p>
              ))}
            </div>

            <div
              className="mt-7 rounded-2xl border p-4 sm:p-5"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'rgba(57, 242, 122, 0.04)',
              }}
            >
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-main)' }}>
                &ldquo;{personal.introduction}&rdquo;
              </p>
            </div>

            {about.interests?.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <span
                  className="text-xs font-semibold tracking-wider uppercase"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Interests:
                </span>
                {about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border px-3 py-1 text-xs font-medium"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-card)',
                      color: 'var(--accent-neon)',
                    }}
                  >
                    {interest}
                  </span>
                ))}
              </div>
            )}
          </motion.div>

          {/* Highlight Cards */}
          <div className="grid grid-cols-1 gap-4 lg:col-span-5">
            {about.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[item.id] || Code2;
              return (
                <motion.div
                  key={item.id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="hex-clip flex h-12 w-12 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105"
                      style={{
                        backgroundColor: 'rgba(57, 242, 122, 0.14)',
                        color: 'var(--accent-neon)',
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold">{item.title}</h3>
                      <p
                        className="mt-1.5 text-sm leading-relaxed"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
