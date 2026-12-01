import { skillSchema } from '../validators/schemas.js';
import {
  listSkills,
  createSkill,
  updateSkill,
  deleteSkill,
} from '../services/skillService.js';
import { verifyAdmin } from '../middlewares/verifyAdmin.js';
import { successResponse, createdResponse } from '../utils/apiResponse.js';

export async function handleListSkills() {
  const { items, grouped } = await listSkills();
  return successResponse(items, 'Skills retrieved successfully', 200, {
    total: items.length,
    grouped,
  });
}

export async function handleCreateSkill(request) {
  await verifyAdmin(request);
  const body = await request.json();
  const parsed = skillSchema.parse(body);
  const created = await createSkill(parsed);
  return createdResponse(created, 'Skill created successfully');
}

export async function handleUpdateSkill(request, context) {
  await verifyAdmin(request);
  const { id } = await context.params;
  const body = await request.json();
  const parsed = skillSchema.parse(body);
  const updated = await updateSkill(id, parsed);
  return successResponse(updated, 'Skill updated successfully');
}

export async function handleDeleteSkill(request, context) {
  await verifyAdmin(request);
  const { id } = await context.params;
  const deleted = await deleteSkill(id);
  return successResponse(deleted, 'Skill deleted successfully');
}
