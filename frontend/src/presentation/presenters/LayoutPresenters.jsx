import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  PhoneNumber,
  resolveLocalizedText,
  useAppStore,
  useProfile,
} from '../../core/index.js';
import { adminNavLinks, publicNavLinks } from '../config/navLinks.js';
import { useDirection } from './useDirection.js';
import Navbar from '../components/layout/Navbar.jsx';
import Footer from '../components/layout/Footer.jsx';
import AdminSidebar from '../components/layout/AdminSidebar.jsx';
import FloatingActions from '../components/layout/FloatingActions.jsx';
import ThemeToggle from '../components/layout/ThemeToggle.jsx';
import LanguageToggle from '../components/layout/LanguageToggle.jsx';

function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, part) => acc?.[part], obj);
}

export function ThemeTogglePresenter() {
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  return <ThemeToggle theme={theme} onToggle={toggleTheme} />;
}

export function LanguageTogglePresenter() {
  const { lang, toggleLang } = useDirection();
  return <LanguageToggle lang={lang} onToggle={toggleLang} />;
}

export function NavbarPresenter() {
  const { lang, t, toggleLang } = useDirection();
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const { data: profile } = useProfile();
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const ids = publicNavLinks.map((l) => l.id);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navItems = publicNavLinks.map((link) => ({
    ...link,
    label: getNestedValue(t, link.key),
  }));

  return (
    <Navbar
      brand={t.brand}
      navItems={navItems}
      activeSection={activeSection}
      cvUrl={profile?.cvUrl || '/Alaa_Qrajah_CV.pdf'}
      downloadCvLabel={t.nav.downloadCv}
      dashboardLabel={t.nav.dashboard}
      theme={theme}
      onToggleTheme={toggleTheme}
      lang={lang}
      onToggleLang={toggleLang}
    />
  );
}

export function FooterPresenter() {
  const { lang, t } = useDirection();
  const { data: profile } = useProfile();

  return (
    <Footer
      name={resolveLocalizedText(profile?.name, lang)}
      title={resolveLocalizedText(profile?.title, lang)}
      rightsText={t.footer.rights}
      builtWithText={t.footer.builtWith}
      backToTopLabel={t.footer.backToTop}
      githubUrl={profile?.github || 'https://github.com/AlaaQrajah'}
      email={profile?.email || 'alaaqaraja2004@gmail.com'}
      whatsAppUrl={PhoneNumber.toWhatsAppUrlSafe(profile?.phone || '+31616671557')}
    />
  );
}

export function FloatingActionsPresenter() {
  const { t } = useDirection();
  const { data: profile } = useProfile();
  return (
    <FloatingActions
      whatsAppUrl={PhoneNumber.toWhatsAppUrlSafe(profile?.phone || '+31616671557')}
      backToTopLabel={t.footer.backToTop}
    />
  );
}

export function AdminSidebarPresenter({ unreadCount = 0 }) {
  const { lang, t, toggleLang } = useDirection();
  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const adminUser = useAppStore((s) => s.adminUser);
  const logout = useAppStore((s) => s.logout);
  const navigate = useNavigate();

  const navItems = adminNavLinks.map((item) => ({
    ...item,
    label: getNestedValue(t, item.key),
  }));

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <AdminSidebar
      brandName={t.brand.name}
      adminEmail={adminUser?.email || 'Admin'}
      navItems={navItems}
      unreadCount={unreadCount}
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
