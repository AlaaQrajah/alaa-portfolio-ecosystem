import { fallbackCvData } from './fallbackCvData.js';

/**
 * Concrete offline/fallback implementation of PortfolioRepositoryPort.
 */
export class FallbackPortfolioRepository {
  getProfile() {
    return fallbackCvData.profile;
  }

  getProjects(category = 'all') {
    return fallbackCvData.projects.filter(
      (p) => category === 'all' || p.category === category
    );
  }

  getSkills() {
    return fallbackCvData.skills;
  }

  getExperience(type = 'all') {
    return fallbackCvData.experience.filter(
      (e) => type === 'all' || e.type === type
    );
  }
}

export default FallbackPortfolioRepository;
