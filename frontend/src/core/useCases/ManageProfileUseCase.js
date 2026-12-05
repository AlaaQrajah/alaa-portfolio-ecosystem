import { validateProfileEntity } from '../entities/ProfileEntity.js';
import { Result } from '../entities/Result.js';

export function createManageProfileUseCase({ portfolioRepository }) {
  return {
    async update(rawInput) {
      try {
        const validated = validateProfileEntity(rawInput);
        const updated = await portfolioRepository.updateProfile(validated);
        return Result.ok(updated);
      } catch (error) {
        return Result.fail(error);
      }
    },

    async seedDatabase() {
      try {
        const summary = await portfolioRepository.seedDatabase();
        return Result.ok(summary);
      } catch (error) {
        return Result.fail(error);
      }
    },
  };
}
