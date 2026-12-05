import { useQuery } from '@tanstack/react-query';
import { useCoreUseCases } from './CoreContext.js';
import { fallbackCvData } from '../services/fallbackCvData.js';

export function useProfile() {
  const { portfolioQueries } = useCoreUseCases();
  return useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      const result = await portfolioQueries.getProfile();
      return result.value;
    },
    placeholderData: fallbackCvData.profile,
  });
}

export function useProjects(category = 'all') {
  const { portfolioQueries } = useCoreUseCases();
  return useQuery({
    queryKey: ['projects', category],
    queryFn: async () => {
      const result = await portfolioQueries.getProjects(category);
      return result.value;
    },
    placeholderData: () =>
      fallbackCvData.projects.filter(
        (p) => category === 'all' || p.category === category
      ),
  });
}

export function useSkills() {
  const { portfolioQueries } = useCoreUseCases();
  return useQuery({
    queryKey: ['skills'],
    queryFn: async () => {
      const result = await portfolioQueries.getSkills();
      return result.value;
    },
    placeholderData: fallbackCvData.skills,
  });
}

export function useExperience(type = 'all') {
  const { portfolioQueries } = useCoreUseCases();
  return useQuery({
    queryKey: ['experience', type],
    queryFn: async () => {
      const result = await portfolioQueries.getExperience(type);
      return result.value;
    },
    placeholderData: () =>
      fallbackCvData.experience.filter(
        (e) => type === 'all' || e.type === type
      ),
  });
}
