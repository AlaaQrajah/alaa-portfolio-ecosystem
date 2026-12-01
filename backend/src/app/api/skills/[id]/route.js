import {
  handleUpdateSkill,
  handleDeleteSkill,
} from '../../../../controllers/skillController.js';
import { withErrorHandler } from '../../../../middlewares/errorHandler.js';

export const runtime = 'nodejs';

export const PUT = withErrorHandler(handleUpdateSkill);
export const DELETE = withErrorHandler(handleDeleteSkill);
