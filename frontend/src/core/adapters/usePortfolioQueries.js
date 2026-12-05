import { useQuery } from '@tanstack/react-query';
import { useCoreUseCases } from './CoreContext.js';
import { useAppStore } from './appStore.js';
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

export function useMessages() {
  const token = useAppStore((s) => s.token);
  const { contactMessages } = useCoreUseCases();
  return useQuery({
    queryKey: ['messages'],
    enabled: Boolean(token),
    queryFn: async () => {
      const result = await contactMessages.listAll();
      if (!result.ok) throw new Error(result.error);
      return result.value;
    },
  });
}

export function useHealth() {
  const { portfolioQueries } = useCoreUseCases();
  return useQuery({
    queryKey: ['health'],
    queryFn: async () => {
      const result = await portfolioQueries.getHealth();
      return result.value;
    },
    refetchInterval: 30000,
  });
}
