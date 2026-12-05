import { NavLink } from 'react-router-dom';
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
  theme,
  onToggleTheme,
  lang,
  onToggleLang,
}) {
  return (
    <aside className="flex w-full flex-col justify-between border-b lg:border-b-0 lg:border-e border-slate-200 dark:border-slate-800/80 bg-white/85 dark:bg-slate-950/75 backdrop-blur-xl p-5 lg:w-72 lg:min-h-screen lg:sticky lg:top-0">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 font-mono text-sm font-extrabold text-white shadow-md shadow-cyan-500/20">
              AQ
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">{brandName}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[140px]">
                {adminEmail}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 lg:hidden">
            <LanguageToggle lang={lang} onToggle={onToggleLang} />
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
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
                    'flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all',
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500/15 to-indigo-500/15 text-cyan-700 dark:text-cyan-300 border border-cyan-500/30'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                  )
                }
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </span>
                {item.path === '/messages' && unreadCount > 0 && (
                  <span className="rounded-full bg-cyan-500 px-2 py-0.5 text-[10px] font-bold text-white">
                    {unreadCount}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="mt-6 space-y-3 border-t border-slate-200 dark:border-slate-800 pt-4">
        <div className="hidden lg:flex items-center justify-between gap-2">
          <LanguageToggle lang={lang} onToggle={onToggleLang} />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>

        {portfolioUrl && (
          <a
            href={portfolioUrl}
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700/80 px-3.5 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-cyan-500/50 transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5 text-cyan-500" />
            <span>{viewSiteLabel}</span>
          </a>
        )}

        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500/10 px-3.5 py-2.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/20 transition-colors cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>{logoutLabel}</span>
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;
