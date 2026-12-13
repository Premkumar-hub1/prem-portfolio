import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  const { personal, navLinks } = PORTFOLIO_DATA;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="border-t py-12"
      style={{
        borderColor: 'var(--border-card)',
        backgroundColor: 'var(--bg-primary)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Logo & Tagline */}
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="font-display inline-flex items-center gap-1.5 text-xl font-bold tracking-tight"
            >
              <span>PREM</span>
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--accent-neon)' }}
              />
            </a>
            <p
              className="mt-2 max-w-xs text-sm"
              style={{ color: 'var(--text-secondary)' }}
            >
              {personal.tagline}
            </p>
          </div>

          {/* Nav Shortcuts */}
          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="text-sm transition-colors hover:text-[#39F27A]"
                style={{ color: 'var(--text-secondary)' }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials & Back-to-top */}
          <div className="flex items-center gap-3">
            <SocialLinks size="sm" />
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-200 hover:-translate-y-0.5 hover:border-[#39F27A] cursor-pointer"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--accent-neon)',
              }}
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          className="mt-8 flex flex-col items-center justify-between gap-2 border-t pt-6 text-xs sm:flex-row"
          style={{
            borderColor: 'var(--border-card)',
            color: 'var(--text-secondary)',
          }}
        >
          <p>&copy; 2026 PREM. All Rights Reserved.</p>
          <p>Built with React, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
}
