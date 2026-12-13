import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Education() {
  const prefersReducedMotion = useReducedMotion();
  const { education } = PORTFOLIO_DATA;

  return (
    <section
      id="education"
      className="relative py-20 sm:py-28"
      style={{ backgroundColor: 'var(--bg-secondary)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={education.eyebrow}
          headingLead={education.headingLead}
          headingAccent={education.headingAccent}
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Animated Timeline Line */}
          <div
            className="absolute top-2 bottom-2 left-2 w-0.5 sm:left-3.5"
            style={{
              background:
                'linear-gradient(to bottom, var(--accent-neon), rgba(57, 242, 122, 0.1))',
            }}
            aria-hidden="true"
          />

          <div className="space-y-8">
            {education.entries.map((entry, idx) => (
              <motion.article
                key={entry.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Hexagonal Timeline Node */}
                <div
                  className="hex-clip absolute top-7 -left-6 flex h-7 w-7 items-center justify-center sm:-left-10 sm:h-8 sm:w-8"
                  style={{
                    backgroundColor: 'var(--accent-neon)',
                    color: 'var(--accent-contrast)',
                  }}
                  aria-hidden="true"
                >
                  <GraduationCap className="h-4 w-4" />
                </div>

                <div className="glass-card-accent rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold"
                          style={{
                            borderColor: 'var(--border-subtle)',
                            backgroundColor: 'rgba(57, 242, 122, 0.08)',
                            color: 'var(--accent-neon)',
                          }}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#39F27A]" />
                          {entry.status}
                        </span>
                        {entry.period && (
                          <span
                            className="rounded-full border px-3 py-1 text-xs font-semibold"
                            style={{
                              borderColor: 'var(--border-card)',
                              backgroundColor: 'var(--bg-card)',
                              color: 'var(--text-secondary)',
                            }}
                          >
                            {entry.period}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                        {entry.institution}
                      </h3>
                      <p
                        className="mt-1.5 flex items-center gap-2 text-base font-medium sm:text-lg"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <BookOpen
                          className="h-4 w-4 shrink-0"
                          style={{ color: 'var(--accent-neon)' }}
                        />
                        <span>{entry.program}</span>
                      </p>
                    </div>

                    {/* CGPA Metric Pill */}
                    <div
                      className="flex shrink-0 flex-col items-start rounded-2xl border px-5 py-3 sm:items-end"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        backgroundColor: 'var(--bg-card)',
                      }}
                    >
                      <span
                        className="text-xs font-medium tracking-wider uppercase"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        Current CGPA
                      </span>
                      <span
                        className="font-display text-3xl font-bold"
                        style={{ color: 'var(--accent-neon)' }}
                      >
                        {entry.cgpa}
                      </span>
                    </div>
                  </div>

                  {/* Core Focus Areas */}
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {entry.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-xl border px-3.5 py-1.5 text-xs font-medium"
                        style={{
                          borderColor: 'var(--border-card)',
                          backgroundColor: 'var(--bg-card)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
