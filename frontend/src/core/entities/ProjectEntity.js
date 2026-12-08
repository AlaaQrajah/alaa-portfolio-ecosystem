import { createBilingualText, resolveLocalizedText } from './BilingualText.js';

export const PROJECT_CATEGORIES = ['frontend', 'fullstack', 'ui', 'mobile'];

export function validateProjectEntity(input) {
  const title = createBilingualText(input?.title?.en, input?.title?.ar);
  const description = createBilingualText(input?.description?.en, input?.description?.ar);
  const category = PROJECT_CATEGORIES.includes(input?.category)
    ? input.category
    : 'frontend';

  const techStack = Array.isArray(input?.techStack)
    ? input.techStack.map((t) => String(t).trim()).filter(Boolean)
    : [];

  if (techStack.length === 0) {
    throw new Error('At least one technology is required');
  }

  return {
    title,
    description,
    longDescription: {
      en: String(input?.longDescription?.en ?? '').trim(),
      ar: String(input?.longDescription?.ar ?? '').trim(),
    },
    highlights: {
      en: Array.isArray(input?.highlights?.en)
        ? input.highlights.en.map((h) => String(h).trim()).filter(Boolean)
        : [],
      ar: Array.isArray(input?.highlights?.ar)
        ? input.highlights.ar.map((h) => String(h).trim()).filter(Boolean)
        : [],
    },
    category,
    techStack,
    liveUrl: String(input?.liveUrl ?? '').trim(),
    repoUrl: String(input?.repoUrl ?? '').trim(),
    imageUrl: String(input?.imageUrl ?? '').trim(),
    featured: Boolean(input?.featured),
    order: Number(input?.order ?? 0) || 0,
  };
}

export function filterProjectsByCriteria(projects, { category = 'all', search = '', lang = 'en' }) {
  const query = String(search ?? '').trim().toLowerCase();
  return (projects || []).filter((proj) => {
    const matchesCat = category === 'all' || proj.category === category;
    if (!matchesCat) return false;
    if (!query) return true;
    const title = resolveLocalizedText(proj.title, lang).toLowerCase();
    const desc = resolveLocalizedText(proj.description, lang).toLowerCase();
    const stack = (proj.techStack || []).join(' ').toLowerCase();
    return title.includes(query) || desc.includes(query) || stack.includes(query);
  });
}
