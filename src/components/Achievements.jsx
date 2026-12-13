import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Award, Binary, Rocket, Trophy } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { GitHubBrandIcon, LeetCodeIcon } from './TechIcons';

function AnimatedCounter({ target, suffix = '' }) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCount(target);
      return;
    }
    if (!inView) return;

    let frameId;
    const duration = 1200;
    const startTime = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, prefersReducedMotion, target]);

  return (
    <span ref={ref} className="font-display tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

function GitHubContributionGraph({ username }) {
  const [state, setState] = useState({
    status: 'loading',
    weeks: [],
    total: null,
  });

  useEffect(() => {
    let active = true;
    const controller = new AbortController();

    async function fetchContributions() {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(
            username
          )}?y=last`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error('Unavailable');
        const data = await res.json();
        if (!active) return;

        if (!Array.isArray(data.contributions) || data.contributions.length === 0) {
          throw new Error('No contribution data');
        }

        // Group last 26 weeks (182 days) so the heatmap fits cleanly without horizontal overflow
        const recent = data.contributions.slice(-182);
        const weeks = [];
        for (let i = 0; i < recent.length; i += 7) {
          weeks.push(recent.slice(i, i + 7));
        }

        setState({
          status: 'loaded',
          weeks,
          total:
            typeof data.total?.lastYear === 'number'
              ? data.total.lastYear
              : null,
        });
      } catch {
        if (!active) return;
        setState({ status: 'unavailable', weeks: [], total: null });
      }
    }

    fetchContributions();
    return () => {
      active = false;
      controller.abort();
    };
  }, [username]);

  const levelColor = (level) => {
    switch (level) {
      case 1:
        return 'rgba(57, 242, 122, 0.25)';
      case 2:
        return 'rgba(57, 242, 122, 0.5)';
      case 3:
        return 'rgba(57, 242, 122, 0.78)';
      case 4:
        return '#39F27A';
      default:
        return 'var(--contrib-empty)';
    }
  };

  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl"
            style={{
              backgroundColor: 'rgba(57, 242, 122, 0.12)',
              color: 'var(--accent-neon)',
            }}
          >
            <GitHubBrandIcon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-lg font-semibold">
              GitHub Activity
            </h3>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              @{username} &bull;{' '}
              {state.status === 'loaded' && state.total !== null
                ? `${state.total} contributions in the last year`
                : 'Public contribution timeline'}
            </p>
          </div>
        </div>

        <a
          href={PORTFOLIO_DATA.socials.github.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors hover:border-[#39F27A]"
          style={{
            borderColor: 'var(--border-card)',
            backgroundColor: 'var(--bg-card)',
            color: 'var(--text-main)',
          }}
        >
          <span>View GitHub</span>
          <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--accent-neon)' }} />
        </a>
      </div>

      {state.status === 'loading' && (
        <div
          className="mt-6 flex h-28 items-center justify-center rounded-2xl border text-xs"
          style={{
            borderColor: 'var(--border-card)',
            color: 'var(--text-secondary)',
          }}
        >
          Loading live GitHub contributions for @{username}...
        </div>
      )}

      {state.status === 'loaded' && (
        <div className="mt-6 overflow-x-auto pb-1">
          <div
            className="inline-grid grid-flow-col gap-1.5"
            role="img"
            aria-label={`GitHub contribution graph for ${username}`}
          >
            {state.weeks.map((week, wIdx) => (
              <div key={wIdx} className="grid grid-rows-7 gap-1.5">
                {week.map((day) => (
                  <div
                    key={day.date}
                    title={`${day.date}: ${day.count} contributions`}
                    className="h-3 w-3 rounded-[3px] transition-transform duration-150 hover:scale-125"
                    style={{ backgroundColor: levelColor(day.level) }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {state.status === 'unavailable' && (
        <div
          className="mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center"
          style={{
            borderColor: 'var(--border-card)',
            backgroundColor: 'var(--bg-secondary)',
          }}
        >
          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Live GitHub contribution data could not be loaded in this session.
            Visit @{username} on GitHub to inspect repositories and commit activity directly.
          </p>
        </div>
      )}
    </div>
  );
}

export function Achievements() {
  const prefersReducedMotion = useReducedMotion();
  const { achievements, socials } = PORTFOLIO_DATA;
  const { mainStat } = achievements;

  return (
    <section id="achievements" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={achievements.eyebrow}
          headingLead={achievements.headingLead}
          headingAccent={achievements.headingAccent}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Geometric Main Achievement Card */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="glass-card-accent relative overflow-hidden rounded-3xl p-7 sm:p-9 lg:col-span-6"
          >
            <div className="relative z-10 flex flex-col justify-between gap-6">
              <div className="flex items-center gap-3.5">
                <div
                  className="hex-clip flex h-14 w-14 items-center justify-center"
                  style={{
                    backgroundColor: 'rgba(57, 242, 122, 0.14)',
                    color: 'var(--accent-neon)',
                  }}
                >
                  <Trophy className="h-6 w-6" />
                </div>
                <div>
                  <span
                    className="text-xs font-semibold tracking-wider uppercase"
                    style={{ color: 'var(--accent-neon)' }}
                  >
                    Algorithmic Practice
                  </span>
                  <h3 className="font-display text-xl font-bold sm:text-2xl">
                    {mainStat.title}
                  </h3>
                </div>
              </div>

              <div className="my-2 flex items-baseline gap-3">
                <div
                  className="text-5xl font-bold tracking-tight sm:text-6xl"
                  style={{ color: 'var(--accent-neon)' }}
                >
                  <AnimatedCounter
                    target={mainStat.value}
                    suffix={mainStat.suffix}
                  />
                </div>
                <span
                  className="font-mono text-xs uppercase"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  // problems_solved
                </span>
              </div>

              <p
                className="text-base leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {mainStat.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={socials.leetcode.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:border-[#39F27A]"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-card)',
                    color: 'var(--text-main)',
                  }}
                >
                  <LeetCodeIcon
                    className="h-4 w-4"
                    style={{ color: 'var(--accent-neon)' }}
                  />
                  <span>LeetCode Profile (@{socials.leetcode.username})</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <div
                  className="inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium"
                  style={{
                    borderColor: 'var(--border-card)',
                    backgroundColor: 'var(--bg-secondary)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <Binary className="h-3.5 w-3.5" style={{ color: 'var(--accent-lime)' }} />
                  <span>C++ &amp; Python</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Live GitHub Contribution Graph */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <GitHubContributionGraph username={socials.github.username} />
          </motion.div>
        </div>

        {/* Additional Verified Milestones */}
        {achievements.highlights?.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {achievements.highlights.map((item, idx) => {
              const Icon = idx === 0 ? Award : Rocket;
              return (
                <motion.div
                  key={item.title}
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="glass-card flex items-start gap-4 rounded-2xl p-6"
                >
                  <div
                    className="hex-clip flex h-12 w-12 shrink-0 items-center justify-center"
                    style={{
                      backgroundColor: 'rgba(57, 242, 122, 0.12)',
                      color: 'var(--accent-neon)',
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p
                      className="text-xs font-semibold tracking-wider uppercase"
                      style={{ color: 'var(--accent-neon)' }}
                    >
                      {item.subtitle}
                    </p>
                    <h3 className="font-display mt-0.5 text-lg font-bold">
                      {item.title}
                    </h3>
                    <p
                      className="mt-1.5 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
