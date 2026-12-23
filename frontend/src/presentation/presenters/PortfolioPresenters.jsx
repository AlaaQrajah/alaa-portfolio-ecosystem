import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import {
  filterProjectsByCriteria,
  openCrispChat,
  PhoneNumber,
  PROJECT_CATEGORIES,
  resolveLocalizedText,
  useExperience,
  useProfile,
  useProjects,
  useSendMessage,
  useSkills,
} from '../../core/index.js';
import { useDirection } from './useDirection.js';
import HeroView from '../components/portfolio/HeroView.jsx';
import AboutBentoView from '../components/portfolio/AboutBentoView.jsx';
import SkillsView from '../components/portfolio/SkillsView.jsx';
import TimelineView from '../components/portfolio/TimelineView.jsx';
import ProjectsGalleryView from '../components/portfolio/ProjectsGalleryView.jsx';
import ContactView from '../components/portfolio/ContactView.jsx';

export function HeroPresenter() {
  const { lang, t } = useDirection();
  const { data: profile } = useProfile();
  const { data: skills = [] } = useSkills();

  const heroJson = {
    focus: profile?.heroJson?.focus || 'React.js & Clean Architecture',
    degree: profile?.heroJson?.degree || 'Informatics Engineering',
    stack:
      profile?.heroJson?.stack?.length > 0
        ? profile.heroJson.stack
        : ['React', 'Tailwind', 'Next.js', 'MongoDB'],
    bilingual:
      profile?.heroJson?.bilingual?.length > 0
        ? profile.heroJson.bilingual
        : ['AR (RTL)', 'EN (LTR)'],
    craftBadge: profile?.heroJson?.craftBadge || 'Clean UI Craft',
    openToWork:
      profile?.heroJson?.openToWork !== undefined ? Boolean(profile.heroJson.openToWork) : true,
  };

  return (
    <HeroView
      name={resolveLocalizedText(profile?.name, lang)}
      englishName={profile?.name?.en || 'Alaa Qrajah'}
      title={resolveLocalizedText(profile?.title, lang)}
      summary={resolveLocalizedText(profile?.summary, lang)}
      availability={resolveLocalizedText(profile?.availability, lang) || t.hero.badge}
      location={resolveLocalizedText(profile?.location, lang)}
      cvUrl={profile?.cvUrl || '/Alaa_Qrajah_CV.pdf'}
      avatarUrl={profile?.avatarUrl || ''}
      githubUrl={profile?.github || 'https://github.com/AlaaQrajah'}
      linkedinUrl={profile?.linkedin || ''}
      heroJson={heroJson}
      marqueeSkills={skills}
      labels={t.hero}
    />
  );
}

export function AboutPresenter() {
  const { lang, t } = useDirection();
  const { data: profile } = useProfile();

  const stats = [
    { label: t.about.stats.experience, value: `${profile?.stats?.yearsExperience ?? 2}+` },
    { label: t.about.stats.projects, value: `${profile?.stats?.projectsCount ?? 12}+` },
    { label: t.about.stats.certifications, value: `${profile?.stats?.certificationsCount ?? 4}` },
    { label: t.about.stats.commitment, value: `${profile?.stats?.satisfactionRate ?? 100}%` },
  ];

  const defaultLanguages = [
    { name: t.about.arabicLabel, level: t.about.arabicLevel },
    { name: t.about.englishLabel, level: t.about.englishLevel },
  ];

  const languages =
    Array.isArray(profile?.languages) && profile.languages.length > 0
      ? profile.languages.map((item) => ({
          name: lang === 'ar' ? item.nameAr || item.nameEn : item.nameEn || item.nameAr,
          level: lang === 'ar' ? item.levelAr || item.levelEn : item.levelEn || item.levelAr,
        }))
      : defaultLanguages;

  const education = resolveLocalizedText(profile?.education, lang) || t.about.educationDesc;

  return (
    <AboutBentoView
      summary={resolveLocalizedText(profile?.summary, lang)}
      location={resolveLocalizedText(profile?.location, lang)}
      education={education}
      languages={languages}
      stats={stats}
      labels={t.about}
    />
  );
}

export function SkillsPresenter() {
  const [activeCategory, setActiveCategory] = useState('all');
  const { t } = useDirection();
  const { data: skills = [] } = useSkills();

  const categories = [
    { key: 'all', label: t.skills.tabs.all },
    { key: 'frontend', label: t.skills.tabs.frontend },
    { key: 'backend', label: t.skills.tabs.backend },
    { key: 'tools', label: t.skills.tabs.tools },
  ];

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'all') return skills;
    return skills.filter((s) => s.category === activeCategory);
  }, [skills, activeCategory]);

  return (
    <SkillsView
      skills={filteredSkills}
      categories={categories}
      activeCategory={activeCategory}
      onSelectCategory={setActiveCategory}
      labels={t.skills}
    />
  );
}

export function TimelinePresenter() {
  const [activeFilter, setActiveFilter] = useState('all');
  const { lang, t } = useDirection();
  const { data: rawItems = [] } = useExperience('all');

  const filters = [
    { key: 'all', label: t.timeline.filters.all },
    { key: 'work', label: t.timeline.filters.work },
    { key: 'education', label: t.timeline.filters.education },
    { key: 'certification', label: t.timeline.filters.certification },
  ];

  const mappedItems = useMemo(
    () =>
      rawItems
        .filter((item) => activeFilter === 'all' || item.type === activeFilter)
        .map((item) => ({
          id: item._id,
          type: item.type,
          typeLabel: t.timeline.types[item.type] || item.type,
          period: resolveLocalizedText(item.period, lang),
          location: resolveLocalizedText(item.location, lang),
          title: resolveLocalizedText(item.title, lang),
          organization: resolveLocalizedText(item.organization, lang),
          description: resolveLocalizedText(item.description, lang),
          technologies: item.technologies || [],
        })),
    [rawItems, activeFilter, lang, t]
  );

  return (
    <TimelineView
      items={mappedItems}
      filters={filters}
      activeFilter={activeFilter}
      onSelectFilter={setActiveFilter}
      labels={t.timeline}
    />
  );
}

export function ProjectsPresenter() {
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const { lang, t } = useDirection();
  const { data: rawProjects = [] } = useProjects('all');

  const categories = ['all', ...PROJECT_CATEGORIES].map((key) => ({
    key,
    label: t.projects.categories[key] || key,
  }));

  const mappedProjects = useMemo(() => {
    const filtered = filterProjectsByCriteria(rawProjects, { category, search, lang });
    return filtered.map((proj) => ({
      id: proj._id,
      title: resolveLocalizedText(proj.title, lang),
      description: resolveLocalizedText(proj.description, lang),
      longDescription: resolveLocalizedText(proj.longDescription, lang),
      category: proj.category,
      categoryLabel: t.projects.categories[proj.category] || proj.category,
      techStack: proj.techStack || [],
      highlights:
        proj.highlights?.[lang]?.length > 0
          ? proj.highlights[lang]
          : proj.highlights?.en || [],
      liveUrl: proj.liveUrl,
      repoUrl: proj.repoUrl,
      imageUrl: proj.imageUrl || '',
      featured: Boolean(proj.featured),
    }));
  }, [rawProjects, category, search, lang, t]);

  return (
    <ProjectsGalleryView
      projects={mappedProjects}
      categories={categories}
      activeCategory={category}
      onSelectCategory={setCategory}
      search={search}
      onSearchChange={setSearch}
      selectedProject={selectedProject}
      onSelectProject={setSelectedProject}
      onCloseModal={() => setSelectedProject(null)}
      labels={t.projects}
    />
  );
}

export function ContactPresenter() {
  const { lang, t } = useDirection();
  const { data: profile } = useProfile();
  const sendMutation = useSendMessage();

  const contactCards = [
    {
      kind: 'email',
      label: t.contact.emailLabel,
      value: profile?.email || 'alaaqaraja2004@gmail.com',
      href: `mailto:${profile?.email || 'alaaqaraja2004@gmail.com'}`,
      copyable: true,
    },
    {
      kind: 'phone',
      label: t.contact.phoneLabel,
      value: profile?.phone || '+31616671557',
      href: PhoneNumber.toWhatsAppUrlSafe(profile?.phone || '+31616671557'),
      copyable: true,
    },
    {
      kind: 'location',
      label: t.contact.locationLabel,
      value: resolveLocalizedText(profile?.location, lang),
      copyable: false,
    },
    ...(profile?.github
      ? [
          {
            kind: 'github',
            label: t.contact.githubLabel,
            value: profile.github.replace(/^https?:\/\/(www\.)?/, ''),
            href: profile.github,
            copyable: false,
          },
        ]
      : []),
    ...(profile?.linkedin
      ? [
          {
            kind: 'linkedin',
            label: 'LinkedIn',
            value: profile.linkedin.replace(/^https?:\/\/(www\.)?/, ''),
            href: profile.linkedin,
            copyable: false,
          },
        ]
      : []),
  ];

  const handleOpenLiveChat = () => {
    const res = openCrispChat(profile?.crispWebsiteId);
    if (res?.blocked) {
      toast.info(t.contact.liveChatBlocked || t.contact.form.error);
    }
  };

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(t.contact.copySuccess);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmitMessage = async (values) => {
    try {
      await sendMutation.mutateAsync(values);
      toast.success(t.contact.form.success);
      return true;
    } catch {
      toast.error(t.contact.form.error);
      return false;
    }
  };

  return (
    <ContactView
      contactCards={contactCards}
      onCopy={handleCopy}
      onOpenLiveChat={handleOpenLiveChat}
      onSubmitMessage={handleSubmitMessage}
      isSubmitting={sendMutation.isPending}
      labels={t.contact}
    />
  );
}
