import {
  handleGetProfile,
  handleUpdateProfile,
} from '../../../controllers/profileController.js';
import { withErrorHandler } from '../../../middlewares/errorHandler.js';

export const runtime = 'nodejs';

export const GET = withErrorHandler(handleGetProfile);
export const PUT = withErrorHandler(handleUpdateProfile);
