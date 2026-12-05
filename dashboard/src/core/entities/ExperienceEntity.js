import { createBilingualText } from './BilingualText.js';

export const EXPERIENCE_TYPES = ['work', 'education', 'certification'];

export function validateExperienceEntity(input) {
  const type = EXPERIENCE_TYPES.includes(input?.type) ? input.type : 'work';
  const title = createBilingualText(input?.title?.en, input?.title?.ar);
  const organization = createBilingualText(input?.organization?.en, input?.organization?.ar);
  const period = createBilingualText(input?.period?.en, input?.period?.ar);
  const description = createBilingualText(input?.description?.en, input?.description?.ar);

  const technologies = Array.isArray(input?.technologies)
    ? input.technologies.map((t) => String(t).trim()).filter(Boolean)
    : [];

  return {
    type,
    title,
    organization,
    location: {
      en: String(input?.location?.en ?? '').trim(),
      ar: String(input?.location?.ar ?? '').trim(),
    },
    period,
    description,
    technologies,
    current: Boolean(input?.current),
    order: Number(input?.order ?? 0) || 0,
  };
}
