import {
  handleListSkills,
  handleCreateSkill,
} from '../../../controllers/skillController.js';
import { withErrorHandler } from '../../../middlewares/errorHandler.js';

export const runtime = 'nodejs';

export const GET = withErrorHandler(handleListSkills);
export const POST = withErrorHandler(handleCreateSkill);
