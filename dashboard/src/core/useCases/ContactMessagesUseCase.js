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

    async listAll() {
      try {
        const messages = await messageGateway.getAll();
        return Result.ok(messages || []);
      } catch (error) {
        return Result.fail(error);
      }
    },

    async toggleRead(id, isRead) {
      try {
        if (!id) return Result.fail('Message ID is required');
        const updated = await messageGateway.toggleRead(id, Boolean(isRead));
        return Result.ok(updated);
      } catch (error) {
        return Result.fail(error);
      }
    },

    async remove(id) {
      try {
        if (!id) return Result.fail('Message ID is required');
        const deleted = await messageGateway.remove(id);
        return Result.ok(deleted);
      } catch (error) {
        return Result.fail(error);
      }
    },
  };
}
