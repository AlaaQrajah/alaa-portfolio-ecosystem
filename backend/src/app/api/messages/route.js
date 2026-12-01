import {
  handleCreateMessage,
  handleListMessages,
} from '../../../controllers/messageController.js';
import { withErrorHandler } from '../../../middlewares/errorHandler.js';

export const runtime = 'nodejs';

export const POST = withErrorHandler(handleCreateMessage);
export const GET = withErrorHandler(handleListMessages);
