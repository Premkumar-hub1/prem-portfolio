import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { TechSkillIcon } from './TechIcons';

export function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const { skills } = PORTFOLIO_DATA;
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skills.categories
      : skills.categories.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow={skills.eyebrow}
            headingLead={skills.headingLead}
            headingAccent={skills.headingAccent}
          />

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="mb-12 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className="rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer"
              style={{
                borderColor:
                  selectedCategory === 'all'
                    ? 'var(--accent-neon)'
                    : 'var(--border-card)',
                backgroundColor:
                  selectedCategory === 'all'
                    ? 'var(--accent-neon)'
                    : 'var(--bg-card)',
                color:
                  selectedCategory === 'all'
                    ? 'var(--accent-contrast)'
                    : 'var(--text-secondary)',
              }}
            >
              All
            </button>
            {skills.categories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(cat.id)}
                  className="rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer"
                  style={{
                    borderColor: isSelected
                      ? 'var(--accent-neon)'
                      : 'var(--border-card)',
                    backgroundColor: isSelected
                      ? 'var(--accent-neon)'
                      : 'var(--bg-card)',
                    color: isSelected
                      ? 'var(--accent-contrast)'
                      : 'var(--text-secondary)',
                  }}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Groups */}
        <div className="space-y-10">
          {visibleCategories.map((category) => (
            <div key={category.id}>
              <div className="mb-5 flex items-center gap-3">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: 'var(--accent-neon)' }}
                />
                <h3 className="font-display text-lg font-semibold tracking-tight sm:text-xl">
                  {category.title}
                </h3>
                <div
                  className="h-px flex-1"
                  style={{ backgroundColor: 'var(--border-card)' }}
                />
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-5">
                {category.items.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    initial={
                      prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="glass-card group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1.5"
                  >
                    {/* Hover neon border glow */}
                    <div
                      className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{ borderColor: 'var(--accent-neon)' }}
                    />

                    <div className="relative z-10 flex flex-col items-center text-center">
                      {/* Hexagonal Icon Badge */}
                      <div className="relative mb-3.5 flex h-16 w-16 items-center justify-center">
                        <div
                          className="hex-clip absolute inset-0 transition-transform duration-300 group-hover:scale-110"
                          style={{
                            backgroundColor: 'rgba(57, 242, 122, 0.12)',
                          }}
                        />
                        <div
                          className="hex-clip relative flex h-[54px] w-[54px] items-center justify-center transition-colors duration-300"
                          style={{
                            backgroundColor: 'var(--bg-secondary)',
                            color: 'var(--text-main)',
                          }}
                        >
                          <TechSkillIcon
                            iconKey={skill.iconKey}
                            className="h-6 w-6 transition-transform duration-300 group-hover:scale-110"
                          />
                        </div>
                      </div>

                      <span className="font-display text-sm font-semibold sm:text-base">
                        {skill.name}
                      </span>
                      <span
                        className="mt-1 text-[11px] font-medium"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {category.title}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
