import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function Navbar({ activeSection, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3 shadow-lg' : 'py-5'
      }`}
      style={{
        backgroundColor: scrolled ? 'var(--bg-nav)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled
          ? '1px solid var(--border-card)'
          : '1px solid transparent',
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-display group flex items-center gap-1.5 text-xl font-bold tracking-tight sm:text-2xl"
        >
          <span>PREM</span>
          <span
            className="inline-block h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-125"
            style={{ backgroundColor: 'var(--accent-neon)' }}
          />
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="relative isolate hidden items-center gap-1 rounded-full border px-2 py-1.5 lg:flex"
          style={{
            borderColor: 'var(--border-card)',
            backgroundColor: 'var(--bg-glass)',
          }}
        >
          {PORTFOLIO_DATA.navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className="relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200"
                style={{
                  color: isActive ? 'var(--accent-contrast)' : 'var(--text-secondary)',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 z-0 rounded-full"
                    style={{ backgroundColor: 'var(--accent-neon)' }}
                  />
                )}
                <span className="relative z-10 hover:opacity-90">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            style={{
              borderColor: 'var(--border-card)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-main)',
            }}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-[#B8F000]" />
            ) : (
              <Moon className="h-4 w-4 text-[#0F9D4B]" />
            )}
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
            className="hidden rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 hover:brightness-110 sm:inline-flex"
            style={{
              backgroundColor: 'var(--accent-neon)',
              color: 'var(--accent-contrast)',
            }}
          >
            Let&apos;s Talk
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-xl border lg:hidden cursor-pointer"
            style={{
              borderColor: 'var(--border-card)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--text-main)',
            }}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="mx-4 mt-3 overflow-hidden rounded-2xl border p-3 lg:hidden"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-card)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div className="flex flex-col gap-1">
              {PORTFOLIO_DATA.navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors"
                    style={{
                      backgroundColor: isActive
                        ? 'rgba(57, 242, 122, 0.14)'
                        : 'transparent',
                      color: isActive ? 'var(--accent-neon)' : 'var(--text-main)',
                    }}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: 'var(--accent-neon)' }}
                      />
                    )}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
