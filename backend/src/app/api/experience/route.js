import {
  handleListExperiences,
  handleCreateExperience,
} from '../../../controllers/experienceController.js';
import { withErrorHandler } from '../../../middlewares/errorHandler.js';

export const runtime = 'nodejs';

export const GET = withErrorHandler(handleListExperiences);
export const POST = withErrorHandler(handleCreateExperience);
