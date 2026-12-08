import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Menu, ShieldCheck, X } from 'lucide-react';
import { cn } from '../../lib/utils.js';
import ThemeToggle from './ThemeToggle.jsx';
import LanguageToggle from './LanguageToggle.jsx';

export function Navbar({
  brand,
  navItems = [],
  activeSection = 'hero',
  cvUrl = '/Alaa_Qrajah_CV.pdf',
  dashboardUrl,
  downloadCvLabel,
  dashboardLabel,
  skipToContentLabel = 'Skip to content',
  theme,
  onToggleTheme,
  lang,
  onToggleLang,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/70 bg-white/80 dark:bg-obsidian/80 backdrop-blur-xl">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:rounded-xl focus:bg-cyan-600 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg"
      >
        {skipToContentLabel}
      </a>
      <div className="mx-auto flex min-h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-600 font-mono text-sm font-extrabold text-white shadow-lg shadow-cyan-500/25 group-hover:scale-105 transition-transform">
            {brand.short}
          </div>
          <div className="leading-tight">
            <p className="text-sm font-bold text-slate-900 dark:text-white">{brand.name}</p>
            <p className="text-[11px] font-medium text-cyan-600 dark:text-cyan-400">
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
                className={cn(
                  'relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'text-cyan-600 dark:text-cyan-300 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-300'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-cyan-500/10 dark:bg-cyan-400/10 border border-cyan-500/20"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle lang={lang} onToggle={onToggleLang} />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <a
            href={cvUrl}
            download
            className="hidden sm:inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700/70 bg-white/80 dark:bg-slate-900/70 px-3.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 transition-all"
          >
            <Download className="h-3.5 w-3.5 text-cyan-500" />
            <span>{downloadCvLabel}</span>
          </a>

          {dashboardUrl && (
            <a
              href={dashboardUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden md:inline-flex h-10 items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-3.5 text-xs font-semibold text-white shadow-md shadow-cyan-500/20 hover:brightness-110 transition-all"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{dashboardLabel}</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700/70 lg:hidden text-slate-700 dark:text-slate-200"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  'rounded-xl px-4 py-2.5 text-sm font-medium',
                  activeSection === link.id
                    ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 font-semibold'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                )}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex items-center gap-2 border-t border-slate-200 dark:border-slate-800 pt-3">
              <a
                href={cvUrl}
                download
                className="flex-1 inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold"
              >
                <Download className="h-3.5 w-3.5 text-cyan-500" />
                {downloadCvLabel}
              </a>
              {dashboardUrl && (
                <a
                  href={dashboardUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-xs font-semibold text-white"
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
