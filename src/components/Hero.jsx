import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Clock,
  Cpu,
  Download,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import premPortrait from '../assets/prem-portrait.jpg';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SocialLinks } from './SocialLinks';

function TypingTitle({ titles }) {
  const prefersReducedMotion = useReducedMotion();
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(titles[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const current = titles[titleIndex];
    let timeout;

    if (!isDeleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex((c) => c + 1), 65);
    } else if (!isDeleting && charIndex === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 1750);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((c) => c - 1), 36);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setTitleIndex((idx) => (idx + 1) % titles.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, prefersReducedMotion, titleIndex, titles]);

  const displayText = prefersReducedMotion
    ? titles[0]
    : titles[titleIndex].slice(0, charIndex);

  return (
    <div className="flex items-center gap-2 text-base font-medium sm:text-lg">
      <span
        className="inline-block h-2 w-2 rounded-full"
        style={{ backgroundColor: 'var(--accent-lime)' }}
      />
      <span style={{ color: 'var(--text-secondary)' }}>Role:</span>
      <span className="font-display font-semibold" style={{ color: 'var(--accent-neon)' }}>
        {displayText}
        {!prefersReducedMotion && (
          <span
            className="ml-0.5 inline-block h-5 w-0.5 animate-pulse align-middle"
            style={{ backgroundColor: 'var(--accent-neon)' }}
          />
        )}
      </span>
    </div>
  );
}

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { personal } = PORTFOLIO_DATA;

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div
            className="mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-[0.2em] uppercase"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'rgba(57, 242, 122, 0.08)',
              color: 'var(--accent-neon)',
            }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{personal.greeting}</span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            {personal.heroHeadingLead}{' '}
            <span
              className="font-serif-italic font-normal"
              style={{ color: 'var(--accent-neon)' }}
            >
              {personal.heroHeadingAccent}
            </span>{' '}
            {personal.heroHeadingTail}
          </h1>

          <div className="mt-5">
            <TypingTitle titles={personal.typingTitles} />
          </div>

          <p
            className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg"
            style={{ color: 'var(--text-secondary)' }}
          >
            {personal.heroDescription}
          </p>

          {/* Primary CTAs + Resume Component */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('projects');
              }}
              className="group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
              style={{
                backgroundColor: 'var(--accent-neon)',
                color: 'var(--accent-contrast)',
              }}
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('contact');
              }}
              className="inline-flex items-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-main)',
              }}
            >
              <span>Get In Touch</span>
            </a>

            {personal.resumeUrl ? (
              <a
                href={personal.resumeUrl}
                download={personal.resumeFileName || true}
                className="inline-flex items-center gap-2 rounded-xl border px-5 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-[#39F27A]"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-glass)',
                  color: 'var(--text-main)',
                }}
              >
                <Download className="h-4 w-4" style={{ color: 'var(--accent-neon)' }} />
                <span>Download Resume</span>
              </a>
            ) : (
              <div
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-medium"
                style={{
                  borderColor: 'var(--border-card)',
                  backgroundColor: 'var(--bg-glass)',
                  color: 'var(--text-secondary)',
                }}
                title="Resume PDF will be available for download soon"
              >
                <Clock className="h-3.5 w-3.5" style={{ color: 'var(--accent-lime)' }} />
                <span>Resume: Coming Soon</span>
              </div>
            )}
          </div>

          {/* Social Icons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span
              className="text-xs font-medium tracking-wider uppercase"
              style={{ color: 'var(--text-secondary)' }}
            >
              Connect
            </span>
            <span
              className="h-px w-8"
              style={{ backgroundColor: 'var(--border-subtle)' }}
            />
            <SocialLinks />
          </div>
        </motion.div>

        {/* Right Column: Portrait & Floating Cards */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <div className="relative mx-auto w-full max-w-[380px] sm:max-w-[420px]">
            {/* Geometric Neon Accent Ring Behind Portrait */}
            <div
              className="absolute -inset-3 rounded-[2.25rem] opacity-30 blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at 30% 25%, var(--accent-neon), transparent 70%)',
              }}
              aria-hidden="true"
            />

            {/* Floating Portrait Frame */}
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, -10, 0] }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
              }
              className="relative overflow-hidden rounded-[2rem] border-2 p-2"
              style={{
                borderColor: 'var(--accent-neon)',
                backgroundColor: 'var(--bg-secondary)',
                boxShadow: '0 24px 70px -20px rgba(57, 242, 122, 0.25)',
              }}
            >
              {/* Subtle Hexagonal Corner Tag */}
              <div
                className="absolute top-4 right-4 z-10 flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold backdrop-blur-md"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'rgba(5, 7, 9, 0.75)',
                  color: '#39F27A',
                }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#39F27A]" />
                <span>CSE &bull; JUIT</span>
              </div>

              <div className="aspect-[4/4.6] w-full overflow-hidden rounded-[1.5rem]">
                <img
                  src={premPortrait}
                  alt="Prem — AI/ML Developer and Computer Science Engineering Student"
                  className="h-full w-full object-cover object-top"
                  loading="eager"
                />
              </div>
            </motion.div>

            {/* Floating Info Card 1: AI/ML Developer */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="glass-card-accent absolute top-6 -left-2 z-20 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:-left-8"
            >
              <div
                className="flex h-8 w-8 items-center justify-center rounded-xl"
                style={{ backgroundColor: 'rgba(57, 242, 122, 0.14)' }}
              >
                <Cpu className="h-4 w-4" style={{ color: 'var(--accent-neon)' }} />
              </div>
              <div>
                <p className="font-display text-xs font-semibold">AI/ML Developer</p>
                <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  Intelligent Systems
                </p>
              </div>
            </motion.div>

            {/* Floating Info Card 2: 300+ Problems Solved */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="glass-card-accent absolute right-2 bottom-20 z-20 flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:-right-7"
            >
              <div
                className="flex h-8 w-8 items-center justify-center rounded-xl"
                style={{ backgroundColor: 'rgba(184, 240, 0, 0.14)' }}
              >
                <Award className="h-4 w-4" style={{ color: 'var(--accent-lime)' }} />
              </div>
              <div>
                <p className="font-display text-xs font-semibold">300+ Problems Solved</p>
                <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  DSA &amp; Algorithms
                </p>
              </div>
            </motion.div>

            {/* Floating Info Card 3: CGPA 8.4 */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="glass-card-accent absolute -bottom-4 left-4 z-20 flex items-center gap-2.5 rounded-2xl px-4 py-2.5 sm:left-8"
            >
              <div
                className="flex h-8 w-8 items-center justify-center rounded-xl"
                style={{ backgroundColor: 'rgba(57, 242, 122, 0.14)' }}
              >
                <GraduationCap
                  className="h-4 w-4"
                  style={{ color: 'var(--accent-neon)' }}
                />
              </div>
              <div>
                <p className="font-display text-xs font-semibold">CGPA {personal.cgpa}</p>
                <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                  JUIT Undergraduate
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
