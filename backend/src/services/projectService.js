import { dbConnect } from '../config/dbConnect.js';
import Project from '../models/Project.js';
import { HttpError } from '../middlewares/verifyAdmin.js';

export async function listProjects({ category } = {}) {
  await dbConnect();
  const filter = {};
  if (category && category !== 'all') {
    filter.category = category;
  }
  return Project.find(filter).sort({ featured: -1, order: 1, createdAt: -1 }).lean();
}

export async function getProjectById(id) {
  await dbConnect();
  const project = await Project.findById(id).lean();
  if (!project) {
    throw new HttpError('Project not found', 404);
  }
  return project;
}

export async function createProject(payload) {
  await dbConnect();
  const created = await Project.create(payload);
  return created.toObject();
}

export async function updateProject(id, payload) {
  await dbConnect();
  const updated = await Project.findByIdAndUpdate(
    id,
    { $set: payload },
    { returnDocument: 'after', runValidators: true }
  ).lean();
  if (!updated) {
    throw new HttpError('Project not found', 404);
  }
  return updated;
}

export async function deleteProject(id) {
  await dbConnect();
  const deleted = await Project.findByIdAndDelete(id).lean();
  if (!deleted) {
    throw new HttpError('Project not found', 404);
  }
  return deleted;
}
