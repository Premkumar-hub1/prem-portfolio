import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Film,
  Layers,
  Orbit,
  Telescope,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { GitHubBrandIcon } from './TechIcons';

const PROJECT_ICON_MAP = {
  exoplanet: Telescope,
  orbit: Orbit,
  hackathon: Activity,
  movie: Film,
};

export function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const { projects } = PORTFOLIO_DATA;

  const featuredProjects = projects.items.filter((p) => p.featured);
  const secondaryProjects = projects.items.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28"
      style={{ backgroundColor: 'var(--bg-secondary)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={projects.eyebrow}
          headingLead={projects.headingLead}
          headingAccent={projects.headingAccent}
        />

        {/* Featured Project Showcase */}
        <div className="space-y-8">
          {featuredProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="glass-card group relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:border-[#39F27A]/45 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span
                      className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold"
                      style={{
                        borderColor: 'var(--border-subtle)',
                        backgroundColor: 'rgba(57, 242, 122, 0.08)',
                        color: 'var(--accent-neon)',
                      }}
                    >
                      <Film className="h-3.5 w-3.5" />
                      <span>{project.category}</span>
                    </span>
                    {project.statusBadge && (
                      <span
                        className="rounded-full border px-2.5 py-1 text-[11px] font-medium"
                        style={{
                          borderColor: 'var(--border-card)',
                          backgroundColor: 'var(--bg-card)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {project.statusBadge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    {project.title}
                  </h3>

                  <p
                    className="mt-4 text-base leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border px-3 py-1 text-xs font-medium"
                        style={{
                          borderColor: 'var(--border-card)',
                          backgroundColor: 'var(--bg-card)',
                          color: 'var(--text-main)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3.5">
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
                        style={{
                          backgroundColor: 'var(--accent-neon)',
                          color: 'var(--accent-contrast)',
                        }}
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          backgroundColor: 'var(--bg-card)',
                          color: 'var(--text-main)',
                        }}
                      >
                        <GitHubBrandIcon className="h-4 w-4" />
                        <span>GitHub Repository</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>

                {project.highlights?.length > 0 && (
                  <div
                    className="rounded-2xl border p-5 sm:p-6 lg:col-span-5"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'rgba(57, 242, 122, 0.04)',
                    }}
                  >
                    <p
                      className="mb-4 text-xs font-semibold tracking-wider uppercase"
                      style={{ color: 'var(--accent-neon)' }}
                    >
                      Key Highlights
                    </p>
                    <ul className="space-y-3">
                      {project.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: 'var(--accent-neon)' }}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Additional Resume Projects Grid */}
        {secondaryProjects.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {secondaryProjects.map((project, idx) => {
              const Icon = PROJECT_ICON_MAP[project.visualType] || Layers;
              return (
                <motion.article
                  key={project.id}
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="glass-card group flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#39F27A]/45"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <div
                        className="hex-clip flex h-12 w-12 items-center justify-center"
                        style={{
                          backgroundColor: 'rgba(57, 242, 122, 0.12)',
                          color: 'var(--accent-neon)',
                        }}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      {project.statusBadge && (
                        <span
                          className="rounded-full border px-3 py-1 text-[11px] font-semibold"
                          style={{
                            borderColor: 'var(--border-subtle)',
                            backgroundColor: 'rgba(57, 242, 122, 0.08)',
                            color: 'var(--accent-neon)',
                          }}
                        >
                          {project.statusBadge}
                        </span>
                      )}
                    </div>

                    <p
                      className="text-xs font-medium tracking-wider uppercase"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {project.category}
                    </p>
                    <h3 className="font-display mt-1 text-xl font-bold tracking-tight">
                      {project.title}
                    </h3>

                    <p
                      className="mt-3 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border px-2.5 py-1 text-[11px] font-medium"
                        style={{
                          borderColor: 'var(--border-card)',
                          backgroundColor: 'var(--bg-card)',
                          color: 'var(--text-main)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
