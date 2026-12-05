import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../../core/index.js';
import { adminNavLinks } from '../config/navLinks.js';
import { useDirection } from './useDirection.js';
import AdminSidebar from '../components/layout/AdminSidebar.jsx';

function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, part) => acc?.[part], obj);
}

export function AdminSidebarPresenter({ unreadCount = 0 }) {
  const { lang, t, toggleLang } = useDirection();
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const adminUser = useAppStore((s) => s.adminUser);
  const logout = useAppStore((s) => s.logout);
  const navigate = useNavigate();

  const portfolioUrl =
    import.meta.env.VITE_PORTFOLIO_URL ||
    (import.meta.env.DEV ? 'http://localhost:5173' : '');

  const navItems = adminNavLinks.map((item) => ({
    ...item,
    label: getNestedValue(t, item.key),
  }));

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <AdminSidebar
      brandName={t.brand.name}
      adminEmail={adminUser?.email || 'Admin'}
      navItems={navItems}
      unreadCount={unreadCount}
      portfolioUrl={portfolioUrl}
      viewSiteLabel={t.admin.nav.viewSite}
      logoutLabel={t.admin.nav.logout}
      onLogout={handleLogout}
      theme={theme}
      onToggleTheme={toggleTheme}
      lang={lang}
      onToggleLang={toggleLang}
    />
  );
}
