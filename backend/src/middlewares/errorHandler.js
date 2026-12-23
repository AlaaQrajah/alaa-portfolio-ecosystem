import { ZodError } from 'zod';
import { errorResponse } from '../utils/apiResponse.js';

/**
 * Wraps Next.js route handlers to catch Zod validation errors, Mongoose errors,
 * custom HttpErrors, and unexpected runtime failures cleanly.
 */
export function withErrorHandler(handler) {
  return async (request, context) => {
    try {
      return await handler(request, context);
    } catch (error) {
      if (error instanceof ZodError) {
        const rawIssues = error.issues ?? error.errors ?? [];
        const formatted = rawIssues.map((issue) => ({
          path: issue.path.join('.'),
          message: issue.message,
        }));
        return errorResponse('Validation failed', 400, { issues: formatted });
      }

      if (error?.name === 'HttpError') {
        return errorResponse(error.message, error.status, error.details);
      }

      if (error?.name === 'CastError') {
        return errorResponse('Invalid resource identifier format', 400);
      }

      if (error?.name === 'ValidationError') {
        return errorResponse(error.message, 400);
      }

      if (error?.code === 11000) {
        return errorResponse('Duplicate record already exists', 409);
      }

      console.error('[API Error]', error);
      return errorResponse(
        error?.message || 'Internal server error',
        error?.status || 500
      );
    }
  };
}
