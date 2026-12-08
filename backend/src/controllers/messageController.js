import { messageSchema, messagePatchSchema } from '../validators/schemas.js';
import {
  createMessage,
  listMessages,
  updateMessageStatus,
  deleteMessage,
} from '../services/messageService.js';
import { verifyAdmin } from '../middlewares/verifyAdmin.js';
import { checkRateLimit } from '../middlewares/rateLimiter.js';
import { sendNewMessageNotification } from '../services/emailNotifier.js';
import { successResponse, createdResponse } from '../utils/apiResponse.js';

export async function handleCreateMessage(request) {
  checkRateLimit(request, {
    keyPrefix: 'contact-message',
    maxRequests: 5,
    windowMs: 10 * 60 * 1000,
    message: 'Too many messages sent. Please try again shortly.',
  });

  const body = await request.json();
  const parsed = messageSchema.parse(body);

  // Silent honeypot drop for automated spam bots
  if (parsed.website) {
    return createdResponse({ ok: true, ignored: true }, 'Message sent successfully');
  }

  const { website: _honeypot, ...messagePayload } = parsed;
  const created = await createMessage(messagePayload);
  void sendNewMessageNotification(messagePayload);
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
