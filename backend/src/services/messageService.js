import { dbConnect } from '../config/dbConnect.js';
import Message from '../models/Message.js';
import { HttpError } from '../middlewares/verifyAdmin.js';

export async function createMessage(payload) {
  await dbConnect();
  const created = await Message.create(payload);
  return created.toObject();
}

export async function listMessages() {
  await dbConnect();
  return Message.find({}).sort({ createdAt: -1 }).lean();
}

export async function updateMessageStatus(id, isRead) {
  await dbConnect();
  const updated = await Message.findByIdAndUpdate(
    id,
    { $set: { isRead } },
    { returnDocument: 'after' }
  ).lean();
  if (!updated) {
    throw new HttpError('Message not found', 404);
  }
  return updated;
}

export async function deleteMessage(id) {
  await dbConnect();
  const deleted = await Message.findByIdAndDelete(id).lean();
  if (!deleted) {
    throw new HttpError('Message not found', 404);
  }
  return deleted;
}
