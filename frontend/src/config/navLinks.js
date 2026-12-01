export const publicNavLinks = [
  { id: 'hero', href: '#hero', key: 'nav.home' },
  { id: 'about', href: '#about', key: 'nav.about' },
  { id: 'skills', href: '#skills', key: 'nav.skills' },
  { id: 'timeline', href: '#timeline', key: 'nav.experience' },
  { id: 'projects', href: '#projects', key: 'nav.projects' },
  { id: 'contact', href: '#contact', key: 'nav.contact' },
];

export const adminNavLinks = [
  { path: '/admin', key: 'admin.nav.overview', icon: 'LayoutDashboard', end: true },
  { path: '/admin/projects', key: 'admin.nav.projects', icon: 'FolderKanban' },
  { path: '/admin/skills', key: 'admin.nav.skills', icon: 'Sparkles' },
  { path: '/admin/experience', key: 'admin.nav.experience', icon: 'Briefcase' },
  { path: '/admin/messages', key: 'admin.nav.messages', icon: 'Mail' },
  { path: '/admin/profile', key: 'admin.nav.profile', icon: 'UserCog' },
];
