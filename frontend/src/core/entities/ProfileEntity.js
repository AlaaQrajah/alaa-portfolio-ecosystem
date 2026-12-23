import { createBilingualText } from './BilingualText.js';
import { Email } from './Email.js';
import { PhoneNumber } from './PhoneNumber.js';

const DEFAULT_LANGUAGES = [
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

export function validateProfileEntity(input) {
  const name = createBilingualText(input?.name?.en, input?.name?.ar);
  const title = createBilingualText(input?.title?.en, input?.title?.ar);
  const location = createBilingualText(input?.location?.en, input?.location?.ar);
  const availability = createBilingualText(input?.availability?.en, input?.availability?.ar);
  const summary = createBilingualText(input?.summary?.en, input?.summary?.ar);
  const email = new Email(input?.email).toString();
  const phone = new PhoneNumber(input?.phone).raw;

  const stats = input?.stats || {};
  const satisfactionRate = Number(stats.satisfactionRate ?? 100);
  if (Number.isNaN(satisfactionRate) || satisfactionRate < 0 || satisfactionRate > 100) {
    throw new Error('Satisfaction rate must be between 0 and 100');
  }

  const languages = Array.isArray(input?.languages)
    ? input.languages
        .filter((item) => item?.nameEn && item?.nameAr)
        .map((item) => ({
          nameEn: String(item.nameEn).trim(),
          nameAr: String(item.nameAr).trim(),
          levelEn: String(item.levelEn || '').trim(),
          levelAr: String(item.levelAr || '').trim(),
        }))
    : DEFAULT_LANGUAGES;

  const heroJsonInput = input?.heroJson || {};

  return {
    name,
    title,
    location,
    availability,
    summary,
    education: {
      en: String(input?.education?.en ?? '').trim(),
      ar: String(input?.education?.ar ?? '').trim(),
    },
    email,
    phone,
    github: String(input?.github ?? '').trim(),
    linkedin: String(input?.linkedin ?? '').trim(),
    cvUrl: String(input?.cvUrl ?? '/Alaa_Qrajah_CV.pdf').trim() || '/Alaa_Qrajah_CV.pdf',
    avatarUrl: String(input?.avatarUrl ?? '').trim(),
    crispWebsiteId: String(input?.crispWebsiteId ?? '04f9cc01-d113-43e4-b5bc-a1e11a139934').trim(),
    heroJson: {
      focus: String(heroJsonInput.focus ?? 'React.js & Clean Architecture').trim(),
      degree: String(heroJsonInput.degree ?? 'Informatics Engineering').trim(),
      stack: Array.isArray(heroJsonInput.stack)
        ? heroJsonInput.stack.map((s) => String(s).trim()).filter(Boolean)
        : ['React', 'Tailwind', 'Next.js', 'MongoDB'],
      bilingual: Array.isArray(heroJsonInput.bilingual)
        ? heroJsonInput.bilingual.map((s) => String(s).trim()).filter(Boolean)
        : ['AR (RTL)', 'EN (LTR)'],
      craftBadge: String(heroJsonInput.craftBadge ?? 'Clean UI Craft').trim(),
      openToWork: heroJsonInput.openToWork !== undefined ? Boolean(heroJsonInput.openToWork) : true,
    },
    languages,
    stats: {
      yearsExperience: Math.max(0, Number(stats.yearsExperience ?? 2)),
      projectsCount: Math.max(0, Number(stats.projectsCount ?? 12)),
      certificationsCount: Math.max(0, Number(stats.certificationsCount ?? 4)),
      satisfactionRate,
    },
  };
}
