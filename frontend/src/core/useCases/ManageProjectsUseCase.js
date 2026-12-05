import { validateProjectEntity } from '../entities/ProjectEntity.js';
import { Result } from '../entities/Result.js';

export function createManageProjectsUseCase({ portfolioRepository }) {
  return {
    async create(rawInput) {
      try {
        const validated = validateProjectEntity(rawInput);
        const created = await portfolioRepository.createProject(validated);
        return Result.ok(created);
      } catch (error) {
        return Result.fail(error);
      }
    },

    async update(id, rawInput) {
      try {
        if (!id) return Result.fail('Project ID is required');
        const validated = validateProjectEntity(rawInput);
        const updated = await portfolioRepository.updateProject(id, validated);
        return Result.ok(updated);
      } catch (error) {
        return Result.fail(error);
      }
    },

    async remove(id) {
      try {
        if (!id) return Result.fail('Project ID is required');
        const deleted = await portfolioRepository.deleteProject(id);
        return Result.ok(deleted);
      } catch (error) {
        return Result.fail(error);
      }
    },
  };
}
