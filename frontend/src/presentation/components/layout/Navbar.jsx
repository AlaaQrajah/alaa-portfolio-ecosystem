import { useState } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Download, Menu, ShieldCheck, X } from 'lucide-react';
import { cn } from '../../lib/utils.js';
import LanguageToggle from './LanguageToggle.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import { NavbarThemeTrigger } from '../theme/ThemeSwitcher.jsx';

export function Navbar({
  brand,
  navItems = [],
  activeSection = 'hero',
  cvUrl = '/Alaa_Qrajah_CV.pdf',
  dashboardUrl,
  downloadCvLabel,
  dashboardLabel,
  skipToContentLabel = 'Skip to content',
  lang,
  onToggleLang,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (current) => {
    setScrolled(current > 16);
  });

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b backdrop-blur-xl theme-transition',
        scrolled && 'shadow-lg'
      )}
      style={{
        borderColor: 'var(--card-border)',
        backgroundColor: scrolled
          ? 'color-mix(in srgb, var(--bg-primary) 90%, transparent)'
          : 'color-mix(in srgb, var(--bg-primary) 78%, transparent)',
      }}
    >
      <a
        href="#main-content"
        style={{
          borderRadius: 'var(--radius-button)',
          background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
          color: 'var(--btn-text)',
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:shadow-lg"
      >
        {skipToContentLabel}
      </a>

      <div className="mx-auto flex min-h-[4.25rem] max-w-7xl 2xl:max-w-[1400px] items-center justify-between gap-2 sm:gap-4 px-3 xs:px-4 py-3 sm:px-6 lg:px-8">
        <a href="#hero" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
          <div
            className="flex h-9 w-9 xs:h-10 xs:w-10 shrink-0 items-center justify-center font-mono text-xs xs:text-sm font-extrabold shadow-lg group-hover:scale-105 theme-transition"
            style={{
              borderRadius: 'var(--radius-button)',
              background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
              color: 'var(--btn-text)',
              boxShadow: '0 8px 20px -6px var(--ambient-glow-color)',
            }}
          >
            {brand.short}
          </div>
          <div className="leading-tight min-w-0">
            <p className="font-heading text-xs xs:text-sm font-bold truncate" style={{ color: 'var(--text-primary)' }}>
              {brand.name}
            </p>
            <p className="hidden xs:block text-[11px] font-medium truncate" style={{ color: 'var(--accent-secondary)' }}>
              {brand.role}
            </p>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                style={{
                  borderRadius: 'var(--radius-button)',
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
                className={cn(
                  'relative px-3.5 py-2 text-sm font-medium theme-transition hover:opacity-100',
                  isActive ? 'font-semibold' : 'opacity-80'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 border"
                    style={{
                      borderRadius: 'var(--radius-button)',
                      backgroundColor: 'color-mix(in srgb, var(--accent-primary) 22%, transparent)',
                      borderColor: 'var(--card-border)',
                    }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 xs:gap-2 shrink-0">
          <LanguageToggle lang={lang} onToggle={onToggleLang} />
          <ThemeToggle />
          <NavbarThemeTrigger />

          <a
            href={cvUrl}
            download
            style={{
              borderRadius: 'var(--radius-button)',
              borderColor: 'var(--card-border)',
              backgroundColor: 'color-mix(in srgb, var(--bg-surface) 45%, var(--bg-primary))',
              color: 'var(--text-primary)',
            }}
            className="hidden sm:inline-flex h-10 items-center gap-2 border px-3.5 text-xs font-semibold hover:brightness-110 theme-transition"
          >
            <Download className="h-3.5 w-3.5" style={{ color: 'var(--accent-secondary)' }} />
            <span>{downloadCvLabel}</span>
          </a>

          {dashboardUrl && (
            <a
              href={dashboardUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                borderRadius: 'var(--radius-button)',
                background:
                  'var(--btn-bg, linear-gradient(135deg, var(--accent-primary), var(--accent-secondary)))',
                color: 'var(--btn-text)',
                boxShadow: '0 8px 20px -8px var(--ambient-glow-color)',
              }}
              className="hidden md:inline-flex h-10 items-center gap-1.5 px-3.5 text-xs font-semibold hover:brightness-110 theme-transition"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{dashboardLabel}</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            style={{
              borderRadius: 'var(--radius-button)',
              borderColor: 'var(--card-border)',
              color: 'var(--text-primary)',
            }}
            className="inline-flex h-10 w-10 items-center justify-center border lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="border-t px-4 py-4 lg:hidden theme-transition"
          style={{
            borderColor: 'var(--card-border)',
            backgroundColor: 'var(--bg-primary)',
          }}
        >
          <div className="flex flex-col gap-1">
            {navItems.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    borderRadius: 'var(--radius-button)',
                    backgroundColor: isActive
                      ? 'color-mix(in srgb, var(--accent-primary) 22%, transparent)'
                      : 'transparent',
                    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                  }}
                  className={cn('px-4 py-2.5 text-sm font-medium', isActive && 'font-semibold')}
                >
                  {link.label}
                </a>
              );
            })}
            <div className="mt-3 flex gap-2 pt-3 border-t" style={{ borderColor: 'var(--card-border)' }}>
              <a
                href={cvUrl}
                download
                style={{
                  borderRadius: 'var(--radius-button)',
                  borderColor: 'var(--card-border)',
                  color: 'var(--text-primary)',
                }}
                className="flex-1 inline-flex h-10 items-center justify-center gap-2 border text-xs font-semibold"
              >
                <Download className="h-3.5 w-3.5" style={{ color: 'var(--accent-secondary)' }} />
                {downloadCvLabel}
              </a>
              {dashboardUrl && (
                <a
                  href={dashboardUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileOpen(false)}
                  style={{
                    borderRadius: 'var(--radius-button)',
                    background:
                      'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                    color: 'var(--btn-text)',
                  }}
                  className="flex-1 inline-flex h-10 items-center justify-center gap-1.5 text-xs font-semibold"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {dashboardLabel}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
