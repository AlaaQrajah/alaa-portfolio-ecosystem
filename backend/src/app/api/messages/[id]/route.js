import {
  handlePatchMessage,
  handleDeleteMessage,
} from '../../../../controllers/messageController.js';
import { withErrorHandler } from '../../../../middlewares/errorHandler.js';

export const runtime = 'nodejs';

export const PATCH = withErrorHandler(handlePatchMessage);
export const DELETE = withErrorHandler(handleDeleteMessage);
