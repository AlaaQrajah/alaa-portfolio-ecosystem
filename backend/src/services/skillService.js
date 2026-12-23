import { dbConnect } from '../config/dbConnect.js';
import Skill from '../models/Skill.js';
import { HttpError } from '../middlewares/verifyAdmin.js';

export async function listSkills() {
  await dbConnect();
  const items = await Skill.find({}).sort({ order: 1, proficiency: -1 }).lean();
  const grouped = items.reduce(
    (acc, skill) => {
      if (!acc[skill.category]) acc[skill.category] = [];
      acc[skill.category].push(skill);
      return acc;
    },
    { frontend: [], backend: [], tools: [] }
  );
  return { items, grouped };
}

export async function createSkill(payload) {
  await dbConnect();
  const created = await Skill.create(payload);
  return created.toObject();
}

export async function updateSkill(id, payload) {
  await dbConnect();
  const updated = await Skill.findByIdAndUpdate(
    id,
    { $set: payload },
    { returnDocument: 'after', runValidators: true }
  ).lean();
  if (!updated) {
    throw new HttpError('Skill not found', 404);
  }
  return updated;
}

export async function deleteSkill(id) {
  await dbConnect();
  const deleted = await Skill.findByIdAndDelete(id).lean();
  if (!deleted) {
    throw new HttpError('Skill not found', 404);
  }
  return deleted;
}
