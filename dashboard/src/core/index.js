export { Result } from './entities/Result.js';
export { Email } from './entities/Email.js';
export { PhoneNumber } from './entities/PhoneNumber.js';
export { createBilingualText, resolveLocalizedText } from './entities/BilingualText.js';
export { filterProjectsByCriteria, PROJECT_CATEGORIES } from './entities/ProjectEntity.js';
export { computeTopSkills, countSkillsByCategory, SKILL_CATEGORIES } from './entities/SkillEntity.js';
export { EXPERIENCE_TYPES } from './entities/ExperienceEntity.js';

export {
  DEFAULT_THEME_ID,
  CLASSIC_THEMES,
  ALL_THEME_IDS,
  VISUAL_THEME_IDS,
  VISUAL_THEMES,
  normalizeThemeId,
  normalizeColorMode,
  resolveActiveThemeSpec,
  resolveVisualTheme,
  buildThemeCssVariables,
} from './entities/ThemeEntity.js';

export { useAppStore } from './adapters/appStore.js';
export {
  useProfile,
  useProjects,
  useSkills,
  useExperience,
  useMessages,
  useHealth,
} from './adapters/usePortfolioQueries.js';
export {
  useAdminLogin,
  useSendMessage,
  useAdminMutations,
} from './adapters/useAdminActions.js';
export {
  mapProjectToFormDto,
  mapFormDtoToProjectPayload,
  mapExperienceToFormDto,
  mapFormDtoToExperiencePayload,
  mapProfileToFormDto,
  mapFormDtoToProfilePayload,
} from './adapters/mappers.js';

export { AppProviders } from './frameworks/AppProviders.jsx';
