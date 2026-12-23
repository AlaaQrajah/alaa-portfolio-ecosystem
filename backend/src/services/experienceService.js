import { dbConnect } from '../config/dbConnect.js';
import Experience from '../models/Experience.js';
import { HttpError } from '../middlewares/verifyAdmin.js';

export async function listExperiences({ type } = {}) {
  await dbConnect();
  const filter = {};
  if (type && type !== 'all') {
    filter.type = type;
  }
  return Experience.find(filter).sort({ order: 1, createdAt: -1 }).lean();
}

export async function createExperience(payload) {
  await dbConnect();
  const created = await Experience.create(payload);
  return created.toObject();
}

export async function updateExperience(id, payload) {
  await dbConnect();
  const updated = await Experience.findByIdAndUpdate(
    id,
    { $set: payload },
    { returnDocument: 'after', runValidators: true }
  ).lean();
  if (!updated) {
    throw new HttpError('Experience item not found', 404);
  }
  return updated;
}

export async function deleteExperience(id) {
  await dbConnect();
  const deleted = await Experience.findByIdAndDelete(id).lean();
  if (!deleted) {
    throw new HttpError('Experience item not found', 404);
  }
  return deleted;
}
