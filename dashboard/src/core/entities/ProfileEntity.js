import { createBilingualText } from './BilingualText.js';
import { Email } from './Email.js';
import { PhoneNumber } from './PhoneNumber.js';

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

  return {
    name,
    title,
    location,
    availability,
    summary,
    email,
    phone,
    github: String(input?.github ?? '').trim(),
    linkedin: String(input?.linkedin ?? '').trim(),
    cvUrl: String(input?.cvUrl ?? '/Alaa_Qrajah_CV.pdf').trim() || '/Alaa_Qrajah_CV.pdf',
    avatarUrl: String(input?.avatarUrl ?? '').trim(),
    stats: {
      yearsExperience: Math.max(0, Number(stats.yearsExperience ?? 2)),
      projectsCount: Math.max(0, Number(stats.projectsCount ?? 12)),
      certificationsCount: Math.max(0, Number(stats.certificationsCount ?? 4)),
      satisfactionRate,
    },
  };
}
