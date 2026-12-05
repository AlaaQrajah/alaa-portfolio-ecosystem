import { validateMessageEntity } from '../entities/MessageEntity.js';
import { Result } from '../entities/Result.js';

export function createContactMessagesUseCase({ messageGateway }) {
  return {
    async send(rawInput) {
      try {
        const validated = validateMessageEntity(rawInput);
        const created = await messageGateway.send(validated);
        return Result.ok(created);
      } catch (error) {
        return Result.fail(error);
      }
    },
  };
}
