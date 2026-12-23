/**
 * Pure DTO <-> Form mappers isolating UI form shapes from domain/API DTO shapes.
 */

export function mapProjectToFormDto(item) {
  if (!item) {
    return {
      titleEn: '',
      titleAr: '',
      descriptionEn: '',
      descriptionAr: '',
      longDescriptionEn: '',
      longDescriptionAr: '',
      highlightsEnText: '',
      highlightsArText: '',
      category: 'frontend',
      techStackText: 'React.js, Tailwind CSS',
      liveUrl: '',
      repoUrl: 'https://github.com/AlaaQrajah',
      imageUrl: '',
      featured: false,
      order: 0,
    };
  }
  return {
    titleEn: item.title?.en || '',
    titleAr: item.title?.ar || '',
    descriptionEn: item.description?.en || '',
    descriptionAr: item.description?.ar || '',
    longDescriptionEn: item.longDescription?.en || '',
    longDescriptionAr: item.longDescription?.ar || '',
    highlightsEnText: (item.highlights?.en || []).join('\n'),
    highlightsArText: (item.highlights?.ar || []).join('\n'),
    category: item.category || 'frontend',
    techStackText: (item.techStack || []).join(', '),
    liveUrl: item.liveUrl || '',
    repoUrl: item.repoUrl || '',
    imageUrl: item.imageUrl || '',
    featured: Boolean(item.featured),
    order: item.order ?? 0,
  };
}

export function mapFormDtoToProjectPayload(values) {
  return {
    title: { en: values.titleEn, ar: values.titleAr },
    description: { en: values.descriptionEn, ar: values.descriptionAr },
    longDescription: {
      en: values.longDescriptionEn,
      ar: values.longDescriptionAr,
    },
    highlights: {
      en: (values.highlightsEnText || '')
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean),
      ar: (values.highlightsArText || '')
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean),
    },
    category: values.category,
    techStack: (values.techStackText || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    liveUrl: values.liveUrl,
    repoUrl: values.repoUrl,
    imageUrl: values.imageUrl,
    featured: values.featured,
    order: values.order,
  };
}

export function mapExperienceToFormDto(item) {
  if (!item) {
    return {
      type: 'work',
      titleEn: '',
      titleAr: '',
      organizationEn: '',
      organizationAr: '',
      locationEn: '',
      locationAr: '',
      periodEn: '',
      periodAr: '',
      descriptionEn: '',
      descriptionAr: '',
      technologiesText: '',
      current: false,
      order: 0,
    };
  }
  return {
    type: item.type || 'work',
    titleEn: item.title?.en || '',
    titleAr: item.title?.ar || '',
    organizationEn: item.organization?.en || '',
    organizationAr: item.organization?.ar || '',
    locationEn: item.location?.en || '',
    locationAr: item.location?.ar || '',
    periodEn: item.period?.en || '',
    periodAr: item.period?.ar || '',
    descriptionEn: item.description?.en || '',
    descriptionAr: item.description?.ar || '',
    technologiesText: (item.technologies || []).join(', '),
    current: Boolean(item.current),
    order: item.order ?? 0,
  };
}

export function mapFormDtoToExperiencePayload(values) {
  return {
    type: values.type,
    title: { en: values.titleEn, ar: values.titleAr },
    organization: { en: values.organizationEn, ar: values.organizationAr },
    location: { en: values.locationEn, ar: values.locationAr },
    period: { en: values.periodEn, ar: values.periodAr },
    description: { en: values.descriptionEn, ar: values.descriptionAr },
    technologies: (values.technologiesText || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    current: values.current,
    order: values.order,
  };
}

export function mapProfileToFormDto(profile) {
  if (!profile) return {};
  const defaultLangs = [
    {
      nameEn: 'Arabic',
      nameAr: 'العربية',
      levelEn: 'Native / Mother Tongue',
      levelAr: 'اللغة الأم',
    },
    {
      nameEn: 'English',
      nameAr: 'الإنجليزية',
      levelEn: 'Professional Working (Good)',
      levelAr: 'جيد جداً — تواصل تقني احترافي',
    },
  ];
  return {
    nameEn: profile.name?.en || '',
    nameAr: profile.name?.ar || '',
    titleEn: profile.title?.en || '',
    titleAr: profile.title?.ar || '',
    locationEn: profile.location?.en || '',
    locationAr: profile.location?.ar || '',
    availabilityEn: profile.availability?.en || '',
    availabilityAr: profile.availability?.ar || '',
    summaryEn: profile.summary?.en || '',
    summaryAr: profile.summary?.ar || '',
    educationEn:
      profile.education?.en ||
      '3rd Year Informatics Engineering Student — Free University of Aleppo',
    educationAr:
      profile.education?.ar || 'طالب هندسة معلوماتية (السنة الثالثة) — جامعة حلب الحرة',
    email: profile.email || '',
    phone: profile.phone || '',
    github: profile.github || '',
    linkedin: profile.linkedin || '',
    cvUrl: profile.cvUrl || '/Alaa_Qrajah_CV.pdf',
    avatarUrl: profile.avatarUrl || '',
    crispWebsiteId: profile.crispWebsiteId || '04f9cc01-d113-43e4-b5bc-a1e11a139934',
    heroFocus: profile.heroJson?.focus || 'React.js & Clean Architecture',
    heroDegree: profile.heroJson?.degree || 'Informatics Engineering',
    heroStackText: (
      profile.heroJson?.stack || ['React', 'Tailwind', 'Next.js', 'MongoDB']
    ).join(', '),
    heroBilingualText: (profile.heroJson?.bilingual || ['AR (RTL)', 'EN (LTR)']).join(', '),
    heroCraftBadge: profile.heroJson?.craftBadge || 'Clean UI Craft',
    heroOpenToWork:
      profile.heroJson?.openToWork !== undefined ? Boolean(profile.heroJson.openToWork) : true,
    languages:
      Array.isArray(profile.languages) && profile.languages.length > 0
        ? profile.languages
        : defaultLangs,
    yearsExperience: profile.stats?.yearsExperience ?? 2,
    projectsCount: profile.stats?.projectsCount ?? 12,
    certificationsCount: profile.stats?.certificationsCount ?? 4,
    satisfactionRate: profile.stats?.satisfactionRate ?? 100,
  };
}

export function mapFormDtoToProfilePayload(values) {
  return {
    name: { en: values.nameEn, ar: values.nameAr },
    title: { en: values.titleEn, ar: values.titleAr },
    location: { en: values.locationEn, ar: values.locationAr },
    availability: { en: values.availabilityEn, ar: values.availabilityAr },
    summary: { en: values.summaryEn, ar: values.summaryAr },
    education: { en: values.educationEn || '', ar: values.educationAr || '' },
    email: values.email,
    phone: values.phone,
    github: values.github,
    linkedin: values.linkedin,
    cvUrl: values.cvUrl,
    avatarUrl: values.avatarUrl,
    crispWebsiteId: values.crispWebsiteId,
    heroJson: {
      focus: values.heroFocus || 'React.js & Clean Architecture',
      degree: values.heroDegree || 'Informatics Engineering',
      stack: (values.heroStackText || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      bilingual: (values.heroBilingualText || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      craftBadge: values.heroCraftBadge || 'Clean UI Craft',
      openToWork: Boolean(values.heroOpenToWork),
    },
    languages: (values.languages || []).filter((l) => l?.nameEn && l?.nameAr),
    stats: {
      yearsExperience: values.yearsExperience,
      projectsCount: values.projectsCount,
      certificationsCount: values.certificationsCount,
      satisfactionRate: values.satisfactionRate,
    },
  };
}
