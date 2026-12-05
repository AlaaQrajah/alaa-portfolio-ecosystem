import { Result } from '../entities/Result.js';

/**
 * Factory creating read interactors that fetch live portfolio data with
 * graceful fallback to offline CV data.
 */
export function createPortfolioQueryUseCases({ portfolioRepository, fallbackRepository }) {
  return {
    async getProfile() {
      try {
        const data = await portfolioRepository.getProfile();
        if (data) return Result.ok(data, { isFallback: false });
      } catch {
        // Fallback handled below
      }
      return Result.ok(fallbackRepository.getProfile(), { isFallback: true });
    },

    async getProjects(category = 'all') {
      try {
        const items = await portfolioRepository.getProjects(category);
        if (Array.isArray(items) && items.length > 0) {
          return Result.ok(items, { isFallback: false });
        }
      } catch {
        // Fallback handled below
      }
      return Result.ok(fallbackRepository.getProjects(category), { isFallback: true });
    },

    async getSkills() {
      try {
        const items = await portfolioRepository.getSkills();
        if (Array.isArray(items) && items.length > 0) {
          return Result.ok(items, { isFallback: false });
        }
      } catch {
        // Fallback handled below
      }
      return Result.ok(fallbackRepository.getSkills(), { isFallback: true });
    },

    async getExperience(type = 'all') {
      try {
        const items = await portfolioRepository.getExperience(type);
        if (Array.isArray(items) && items.length > 0) {
          return Result.ok(items, { isFallback: false });
        }
      } catch {
        // Fallback handled below
      }
      return Result.ok(fallbackRepository.getExperience(type), { isFallback: true });
    },

    async getHealth() {
      try {
        const health = await portfolioRepository.getHealth();
        return Result.ok(health || { status: 'offline', database: 'offline' });
      } catch {
        return Result.ok({ status: 'offline', database: 'offline' });
      }
    },
  };
}
