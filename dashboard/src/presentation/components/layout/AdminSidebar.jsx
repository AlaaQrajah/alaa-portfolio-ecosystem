import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Briefcase,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Sparkles,
  UserCog,
} from 'lucide-react';
import { cn } from '../../lib/utils.js';
import ThemeToggle from './ThemeToggle.jsx';
import LanguageToggle from './LanguageToggle.jsx';
import { SidebarThemeTrigger } from '../theme/ThemeSwitcher.jsx';

const iconMap = {
  LayoutDashboard,
  FolderKanban,
  Sparkles,
  Briefcase,
  Mail,
  UserCog,
};

export function AdminSidebar({
  brandName,
  adminEmail,
  navItems = [],
  unreadCount = 0,
  portfolioUrl,
  viewSiteLabel,
  logoutLabel,
  onLogout,
  lang,
  onToggleLang,
}) {
  return (
    <aside
      style={{
        borderColor: 'var(--card-border)',
        backgroundColor: 'color-mix(in srgb, var(--bg-primary) 82%, transparent)',
      }}
      className="flex w-full flex-col justify-between border-b lg:border-b-0 lg:border-e backdrop-blur-xl p-5 lg:w-72 lg:min-h-screen lg:sticky lg:top-0 theme-transition"
    >
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center font-mono text-sm font-extrabold shadow-md theme-transition"
              style={{
                borderRadius: 'var(--radius-button)',
                background:
                  'var(--btn-bg, linear-gradient(135deg, var(--accent-primary), var(--accent-secondary)))',
                color: 'var(--btn-text)',
                boxShadow: '0 8px 20px -6px var(--ambient-glow-color)',
              }}
            >
              AQ
            </div>
            <div>
              <p className="font-heading text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                {brandName}
              </p>
              <p
                className="text-xs truncate max-w-[140px]"
                style={{ color: 'var(--text-secondary)' }}
              >
                {adminEmail}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 lg:hidden">
            <LanguageToggle lang={lang} onToggle={onToggleLang} />
            <ThemeToggle />
            <SidebarThemeTrigger />
          </div>
        </div>

        <nav className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-1">
          {navItems.map((item) => {
            const Icon = iconMap[item.icon] || LayoutDashboard;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'relative flex items-center justify-between px-3.5 py-2.5 text-sm font-medium theme-transition',
                    isActive ? 'font-semibold' : 'opacity-80 hover:opacity-100'
                  )
                }
                style={({ isActive }) => ({
                  borderRadius: 'var(--radius-button)',
                  color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                })}
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="admin-active-nav"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 border"
                        style={{
                          borderRadius: 'var(--radius-button)',
                          backgroundColor:
                            'color-mix(in srgb, var(--accent-primary) 20%, transparent)',
                          borderColor: 'var(--card-border)',
                        }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2.5">
                      <Icon
                        className="h-4 w-4"
                        style={isActive ? { color: 'var(--accent-secondary)' } : undefined}
                      />
                      <span>{item.label}</span>
                    </span>
                    {item.path === '/messages' && unreadCount > 0 && (
                      <span
                        className="relative z-10 rounded-full px-2 py-0.5 text-[10px] font-bold"
                        style={{
                          background: 'var(--btn-bg)',
                          color: 'var(--btn-text)',
                        }}
                      >
                        {unreadCount}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div
        className="mt-6 space-y-3 border-t pt-4"
        style={{ borderColor: 'var(--card-border)' }}
      >
        <div className="hidden lg:flex items-center justify-between gap-2">
          <LanguageToggle lang={lang} onToggle={onToggleLang} />
          <div className="flex items-center gap-1.5">
            <ThemeToggle />
            <SidebarThemeTrigger />
          </div>
        </div>

        {portfolioUrl && (
          <a
            href={portfolioUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              borderRadius: 'var(--radius-button)',
              borderColor: 'var(--card-border)',
              backgroundColor: 'var(--surface-soft)',
              color: 'var(--text-primary)',
            }}
            className="flex w-full items-center justify-center gap-2 border px-3.5 py-2.5 text-xs font-semibold hover:brightness-110 theme-transition"
          >
            <ExternalLink className="h-3.5 w-3.5" style={{ color: 'var(--accent-secondary)' }} />
            <span>{viewSiteLabel}</span>
          </a>
        )}

        <button
          type="button"
          onClick={onLogout}
          style={{ borderRadius: 'var(--radius-button)' }}
          className="flex w-full items-center justify-center gap-2 bg-rose-500/12 px-3.5 py-2.5 text-xs font-semibold text-rose-400 hover:bg-rose-500/22 theme-transition cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>{logoutLabel}</span>
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;
