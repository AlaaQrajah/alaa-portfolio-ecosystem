import { projectSchema } from '../validators/schemas.js';
import {
  listProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
} from '../services/projectService.js';
import { verifyAdmin } from '../middlewares/verifyAdmin.js';
import { successResponse, createdResponse } from '../utils/apiResponse.js';

export async function handleListProjects(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category') || 'all';
  const projects = await listProjects({ category });
  return successResponse(projects, 'Projects retrieved successfully', 200, {
    total: projects.length,
  });
}

export async function handleCreateProject(request) {
  await verifyAdmin(request);
  const body = await request.json();
  const parsed = projectSchema.parse(body);
  const created = await createProject(parsed);
  return createdResponse(created, 'Project created successfully');
}

export async function handleGetProject(request, context) {
  const { id } = await context.params;
  const project = await getProjectById(id);
  return successResponse(project, 'Project retrieved successfully');
}

export async function handleUpdateProject(request, context) {
  await verifyAdmin(request);
  const { id } = await context.params;
  const body = await request.json();
  const parsed = projectSchema.parse(body);
  const updated = await updateProject(id, parsed);
  return successResponse(updated, 'Project updated successfully');
}

export async function handleDeleteProject(request, context) {
  await verifyAdmin(request);
  const { id } = await context.params;
  const deleted = await deleteProject(id);
  return successResponse(deleted, 'Project deleted successfully');
}
