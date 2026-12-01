import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { authApi } from '../api/authApi';
import { projectsApi } from '../api/projectsApi';
import { skillsApi } from '../api/skillsApi';
import { experienceApi } from '../api/experienceApi';
import { messagesApi } from '../api/messagesApi';

export function useAdminMutations() {
  const qc = useQueryClient();

  const handleSuccess = (keys, msg) => {
    keys.forEach((key) => qc.invalidateQueries({ queryKey: [key] }));
    if (msg) toast.success(msg);
  };

  const handleError = (error) => {
    toast.error(error?.message || 'Operation failed');
  };

  const updateProfile = useMutation({
    mutationFn: (payload) => authApi.updateProfile(payload),
    onSuccess: () => handleSuccess(['profile'], 'Profile updated successfully'),
    onError: handleError,
  });

  const createProject = useMutation({
    mutationFn: (payload) => projectsApi.create(payload),
    onSuccess: () => handleSuccess(['projects'], 'Project created'),
    onError: handleError,
  });

  const updateProject = useMutation({
    mutationFn: ({ id, payload }) => projectsApi.update(id, payload),
    onSuccess: () => handleSuccess(['projects'], 'Project updated'),
    onError: handleError,
  });

  const deleteProject = useMutation({
    mutationFn: (id) => projectsApi.remove(id),
    onSuccess: () => handleSuccess(['projects'], 'Project deleted'),
    onError: handleError,
  });

  const createSkill = useMutation({
    mutationFn: (payload) => skillsApi.create(payload),
    onSuccess: () => handleSuccess(['skills'], 'Skill added'),
    onError: handleError,
  });

  const updateSkill = useMutation({
    mutationFn: ({ id, payload }) => skillsApi.update(id, payload),
    onSuccess: () => handleSuccess(['skills'], 'Skill updated'),
    onError: handleError,
  });

  const deleteSkill = useMutation({
    mutationFn: (id) => skillsApi.remove(id),
    onSuccess: () => handleSuccess(['skills'], 'Skill deleted'),
    onError: handleError,
  });

  const createExperience = useMutation({
    mutationFn: (payload) => experienceApi.create(payload),
    onSuccess: () => handleSuccess(['experience'], 'Milestone added'),
    onError: handleError,
  });

  const updateExperience = useMutation({
    mutationFn: ({ id, payload }) => experienceApi.update(id, payload),
    onSuccess: () => handleSuccess(['experience'], 'Milestone updated'),
    onError: handleError,
  });

  const deleteExperience = useMutation({
    mutationFn: (id) => experienceApi.remove(id),
    onSuccess: () => handleSuccess(['experience'], 'Milestone deleted'),
    onError: handleError,
  });

  const toggleMessageRead = useMutation({
    mutationFn: ({ id, isRead }) => messagesApi.toggleRead(id, isRead),
    onSuccess: () => handleSuccess(['messages'], 'Message status updated'),
    onError: handleError,
  });

  const deleteMessage = useMutation({
    mutationFn: (id) => messagesApi.remove(id),
    onSuccess: () => handleSuccess(['messages'], 'Message deleted'),
    onError: handleError,
  });

  const seedDatabase = useMutation({
    mutationFn: () => authApi.seedDatabase(),
    onSuccess: () =>
      handleSuccess(
        ['profile', 'projects', 'skills', 'experience', 'messages', 'health'],
        'Database seeded with Alaa Qrajah CV data!'
      ),
    onError: handleError,
  });

  return {
    updateProfile,
    createProject,
    updateProject,
    deleteProject,
    createSkill,
    updateSkill,
    deleteSkill,
    createExperience,
    updateExperience,
    deleteExperience,
    toggleMessageRead,
    deleteMessage,
    seedDatabase,
  };
}

export default useAdminMutations;
