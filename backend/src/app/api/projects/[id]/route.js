import {
  handleGetProject,
  handleUpdateProject,
  handleDeleteProject,
} from '../../../../controllers/projectController.js';
import { withErrorHandler } from '../../../../middlewares/errorHandler.js';

export const runtime = 'nodejs';

export const GET = withErrorHandler(handleGetProject);
export const PUT = withErrorHandler(handleUpdateProject);
export const DELETE = withErrorHandler(handleDeleteProject);
