import { messageSchema, messagePatchSchema } from '../validators/schemas.js';
import {
  createMessage,
  listMessages,
  updateMessageStatus,
  deleteMessage,
} from '../services/messageService.js';
import { verifyAdmin } from '../middlewares/verifyAdmin.js';
import { successResponse, createdResponse } from '../utils/apiResponse.js';

export async function handleCreateMessage(request) {
  const body = await request.json();
  const parsed = messageSchema.parse(body);
  const created = await createMessage(parsed);
  return createdResponse(created, 'Message sent successfully');
}

export async function handleListMessages(request) {
  await verifyAdmin(request);
  const messages = await listMessages();
  const unreadCount = messages.filter((m) => !m.isRead).length;
  return successResponse(messages, 'Messages retrieved successfully', 200, {
    total: messages.length,
    unreadCount,
  });
}

export async function handlePatchMessage(request, context) {
  await verifyAdmin(request);
  const { id } = await context.params;
  const body = await request.json();
  const parsed = messagePatchSchema.parse(body);
  const updated = await updateMessageStatus(id, parsed.isRead);
  return successResponse(updated, 'Message status updated successfully');
}

export async function handleDeleteMessage(request, context) {
  await verifyAdmin(request);
  const { id } = await context.params;
  const deleted = await deleteMessage(id);
  return successResponse(deleted, 'Message deleted successfully');
}
