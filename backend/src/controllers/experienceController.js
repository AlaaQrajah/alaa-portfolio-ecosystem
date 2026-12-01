import { experienceSchema } from '../validators/schemas.js';
import {
  listExperiences,
  createExperience,
  updateExperience,
  deleteExperience,
} from '../services/experienceService.js';
import { verifyAdmin } from '../middlewares/verifyAdmin.js';
import { successResponse, createdResponse } from '../utils/apiResponse.js';

export async function handleListExperiences(request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') || 'all';
  const items = await listExperiences({ type });
  return successResponse(items, 'Experience items retrieved successfully', 200, {
    total: items.length,
  });
}

export async function handleCreateExperience(request) {
  await verifyAdmin(request);
  const body = await request.json();
  const parsed = experienceSchema.parse(body);
  const created = await createExperience(parsed);
  return createdResponse(created, 'Experience item created successfully');
}

export async function handleUpdateExperience(request, context) {
  await verifyAdmin(request);
  const { id } = await context.params;
  const body = await request.json();
  const parsed = experienceSchema.parse(body);
  const updated = await updateExperience(id, parsed);
  return successResponse(updated, 'Experience item updated successfully');
}

export async function handleDeleteExperience(request, context) {
  await verifyAdmin(request);
  const { id } = await context.params;
  const deleted = await deleteExperience(id);
  return successResponse(deleted, 'Experience item deleted successfully');
}
