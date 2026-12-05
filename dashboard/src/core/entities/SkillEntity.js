export const SKILL_CATEGORIES = ['frontend', 'backend', 'tools'];

export function validateSkillEntity(input) {
  const name = String(input?.name ?? '').trim();
  if (!name) {
    throw new Error('Skill name is required');
  }

  const category = SKILL_CATEGORIES.includes(input?.category) ? input.category : 'frontend';
  const proficiency = Number(input?.proficiency);
  if (Number.isNaN(proficiency) || proficiency < 0 || proficiency > 100) {
    throw new Error('Skill proficiency must be between 0 and 100');
  }

  return {
    name,
    category,
    proficiency,
    icon: String(input?.icon ?? 'Code2').trim() || 'Code2',
    order: Number(input?.order ?? 0) || 0,
  };
}

export function computeTopSkills(skills, limit = 7) {
  return [...(skills || [])]
    .sort((a, b) => b.proficiency - a.proficiency)
    .slice(0, limit);
}

export function countSkillsByCategory(skills) {
  const counts = { frontend: 0, backend: 0, tools: 0 };
  (skills || []).forEach((s) => {
    if (counts[s.category] !== undefined) counts[s.category] += 1;
  });
  return counts;
}
