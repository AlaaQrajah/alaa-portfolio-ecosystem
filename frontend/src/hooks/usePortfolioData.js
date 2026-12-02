import { useQuery } from '@tanstack/react-query';
import { authApi } from '../api/authApi';
import { projectsApi } from '../api/projectsApi';
import { skillsApi } from '../api/skillsApi';
import { experienceApi } from '../api/experienceApi';
import { messagesApi } from '../api/messagesApi';
import { fallbackCvData } from '../data/fallbackCvData';
import { useAppStore } from '../stores/useAppStore';

export function useProfile() {
  return useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      try {
        const res = await authApi.getProfile();
        return res?.data || fallbackCvData.profile;
      } catch {
        return fallbackCvData.profile;
      }
    },
    placeholderData: fallbackCvData.profile,
  });
}

export function useProjects(category = 'all') {
  return useQuery({
    queryKey: ['projects', category],
    queryFn: async () => {
      try {
        const res = await projectsApi.getAll(category);
        const items = res?.data;
        if (Array.isArray(items) && items.length > 0) return items;
        return fallbackCvData.projects.filter(
          (p) => category === 'all' || p.category === category
        );
      } catch {
        return fallbackCvData.projects.filter(
          (p) => category === 'all' || p.category === category
        );
      }
    },
    placeholderData: () =>
      fallbackCvData.projects.filter(
        (p) => category === 'all' || p.category === category
      ),
  });
}

export function useSkills() {
  return useQuery({
    queryKey: ['skills'],
    queryFn: async () => {
      try {
        const res = await skillsApi.getAll();
        const items = res?.data;
        if (Array.isArray(items) && items.length > 0) return items;
        return fallbackCvData.skills;
      } catch {
        return fallbackCvData.skills;
      }
    },
    placeholderData: fallbackCvData.skills,
  });
}

export function useExperience(type = 'all') {
  return useQuery({
    queryKey: ['experience', type],
    queryFn: async () => {
      try {
        const res = await experienceApi.getAll(type);
        const items = res?.data;
        if (Array.isArray(items) && items.length > 0) return items;
        return fallbackCvData.experience.filter(
          (e) => type === 'all' || e.type === type
        );
      } catch {
        return fallbackCvData.experience.filter(
          (e) => type === 'all' || e.type === type
        );
      }
    },
    placeholderData: () =>
      fallbackCvData.experience.filter(
        (e) => type === 'all' || e.type === type
      ),
  });
}

export function useMessages() {
  const token = useAppStore((s) => s.token);
  return useQuery({
    queryKey: ['messages'],
    enabled: Boolean(token),
    queryFn: async () => {
      const res = await messagesApi.getAll();
      return res?.data || [];
    },
  });
}

export function useHealth() {
  return useQuery({
    queryKey: ['health'],
    queryFn: async () => {
      try {
        const res = await authApi.getHealth();
        return res?.data || { status: 'offline', database: 'offline' };
      } catch {
        return { status: 'offline', database: 'offline' };
      }
    },
    refetchInterval: 30000,
  });
}
