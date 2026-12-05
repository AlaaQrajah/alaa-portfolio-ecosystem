import { useMutation } from '@tanstack/react-query';
import { useCoreUseCases } from './CoreContext.js';

export function useSendMessage() {
  const { contactMessages } = useCoreUseCases();
  return useMutation({
    mutationFn: async (payload) => {
      const result = await contactMessages.send(payload);
      if (!result.ok) {
        throw new Error(result.error || 'Failed to send message');
      }
      return result.value;
    },
  });
}
