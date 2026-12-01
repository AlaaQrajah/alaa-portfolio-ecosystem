import {
  handleUpdateExperience,
  handleDeleteExperience,
} from '../../../../controllers/experienceController.js';
import { withErrorHandler } from '../../../../middlewares/errorHandler.js';

export const runtime = 'nodejs';

export const PUT = withErrorHandler(handleUpdateExperience);
export const DELETE = withErrorHandler(handleDeleteExperience);
