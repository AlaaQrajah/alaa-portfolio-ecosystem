import { validateExperienceEntity } from '../entities/ExperienceEntity.js';
import { Result } from '../entities/Result.js';

export function createManageExperienceUseCase({ portfolioRepository }) {
  return {
    async create(rawInput) {
      try {
        const validated = validateExperienceEntity(rawInput);
        const created = await portfolioRepository.createExperience(validated);
        return Result.ok(created);
      } catch (error) {
        return Result.fail(error);
      }
    },

    async update(id, rawInput) {
      try {
        if (!id) return Result.fail('Experience ID is required');
        const validated = validateExperienceEntity(rawInput);
        const updated = await portfolioRepository.updateExperience(id, validated);
        return Result.ok(updated);
      } catch (error) {
        return Result.fail(error);
      }
    },

    async remove(id) {
      try {
        if (!id) return Result.fail('Experience ID is required');
        const deleted = await portfolioRepository.deleteExperience(id);
        return Result.ok(deleted);
      } catch (error) {
        return Result.fail(error);
      }
    },
  };
}
