import {
  handleListProjects,
  handleCreateProject,
} from '../../../controllers/projectController.js';
import { withErrorHandler } from '../../../middlewares/errorHandler.js';

export const runtime = 'nodejs';

export const GET = withErrorHandler(handleListProjects);
export const POST = withErrorHandler(handleCreateProject);
