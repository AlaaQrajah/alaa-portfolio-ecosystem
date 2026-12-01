import { handleLogin } from '../../../../controllers/authController.js';
import { withErrorHandler } from '../../../../middlewares/errorHandler.js';

export const runtime = 'nodejs';

export const POST = withErrorHandler(handleLogin);
