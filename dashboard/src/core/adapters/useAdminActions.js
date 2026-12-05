import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useCoreUseCases } from './CoreContext.js';
import { useAppStore } from './appStore.js';

function unwrapResult(result) {
  if (!result.ok) {
    throw new Error(result.error || 'Operation failed');
  }
  return result.value;
}

export function useAdminLogin() {
  const { authenticateAdmin } = useCoreUseCases();
  const setAuth = useAppStore((s) => s.setAuth);

  return useMutation({
    mutationFn: async (credentials) => unwrapResult(await authenticateAdmin(credentials)),
    onSuccess: (session) => {
      setAuth(session.token, session.user);
    },
  });
}

export function useSendMessage() {
  const { contactMessages } = useCoreUseCases();
  return useMutation({
    mutationFn: async (payload) => unwrapResult(await contactMessages.send(payload)),
  });
}

export function useAdminMutations() {
  const qc = useQueryClient();
  const {
    manageProjects,
    manageSkills,
    manageExperience,
    manageProfile,
    contactMessages,
  } = useCoreUseCases();

  const handleSuccess = (keys, msg) => {
    keys.forEach((key) => qc.invalidateQueries({ queryKey: [key] }));
    if (msg) toast.success(msg);
  };

  const handleError = (error) => {
    toast.error(error?.message || 'Operation failed');
  };

  const updateProfile = useMutation({
    mutationFn: async (payload) => unwrapResult(await manageProfile.update(payload)),
    onSuccess: () => handleSuccess(['profile'], 'Profile updated successfully'),
    onError: handleError,
  });

  const createProject = useMutation({
    mutationFn: async (payload) => unwrapResult(await manageProjects.create(payload)),
    onSuccess: () => handleSuccess(['projects'], 'Project created'),
    onError: handleError,
  });

  const updateProject = useMutation({
    mutationFn: async ({ id, payload }) =>
      unwrapResult(await manageProjects.update(id, payload)),
    onSuccess: () => handleSuccess(['projects'], 'Project updated'),
    onError: handleError,
  });

  const deleteProject = useMutation({
    mutationFn: async (id) => unwrapResult(await manageProjects.remove(id)),
    onSuccess: () => handleSuccess(['projects'], 'Project deleted'),
    onError: handleError,
  });

  const createSkill = useMutation({
    mutationFn: async (payload) => unwrapResult(await manageSkills.create(payload)),
    onSuccess: () => handleSuccess(['skills'], 'Skill added'),
    onError: handleError,
  });

  const updateSkill = useMutation({
    mutationFn: async ({ id, payload }) =>
      unwrapResult(await manageSkills.update(id, payload)),
    onSuccess: () => handleSuccess(['skills'], 'Skill updated'),
    onError: handleError,
  });

  const deleteSkill = useMutation({
    mutationFn: async (id) => unwrapResult(await manageSkills.remove(id)),
    onSuccess: () => handleSuccess(['skills'], 'Skill deleted'),
    onError: handleError,
  });

  const createExperience = useMutation({
    mutationFn: async (payload) => unwrapResult(await manageExperience.create(payload)),
    onSuccess: () => handleSuccess(['experience'], 'Milestone added'),
    onError: handleError,
  });

  const updateExperience = useMutation({
    mutationFn: async ({ id, payload }) =>
      unwrapResult(await manageExperience.update(id, payload)),
    onSuccess: () => handleSuccess(['experience'], 'Milestone updated'),
    onError: handleError,
  });

  const deleteExperience = useMutation({
    mutationFn: async (id) => unwrapResult(await manageExperience.remove(id)),
    onSuccess: () => handleSuccess(['experience'], 'Milestone deleted'),
    onError: handleError,
  });

  const toggleMessageRead = useMutation({
    mutationFn: async ({ id, isRead }) =>
      unwrapResult(await contactMessages.toggleRead(id, isRead)),
    onSuccess: () => handleSuccess(['messages'], 'Message status updated'),
    onError: handleError,
  });

  const deleteMessage = useMutation({
    mutationFn: async (id) => unwrapResult(await contactMessages.remove(id)),
    onSuccess: () => handleSuccess(['messages'], 'Message deleted'),
    onError: handleError,
  });

  const seedDatabase = useMutation({
    mutationFn: async () => unwrapResult(await manageProfile.seedDatabase()),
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
