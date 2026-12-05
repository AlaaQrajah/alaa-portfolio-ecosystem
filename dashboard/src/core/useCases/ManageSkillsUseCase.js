import { validateSkillEntity } from '../entities/SkillEntity.js';
import { Result } from '../entities/Result.js';

export function createManageSkillsUseCase({ portfolioRepository }) {
  return {
    async create(rawInput) {
      try {
        const validated = validateSkillEntity(rawInput);
        const created = await portfolioRepository.createSkill(validated);
        return Result.ok(created);
      } catch (error) {
        return Result.fail(error);
      }
    },

    async update(id, rawInput) {
      try {
        if (!id) return Result.fail('Skill ID is required');
        const validated = validateSkillEntity(rawInput);
        const updated = await portfolioRepository.updateSkill(id, validated);
        return Result.ok(updated);
      } catch (error) {
        return Result.fail(error);
      }
    },

    async remove(id) {
      try {
        if (!id) return Result.fail('Skill ID is required');
        const deleted = await portfolioRepository.deleteSkill(id);
        return Result.ok(deleted);
      } catch (error) {
        return Result.fail(error);
      }
    },
  };
}
