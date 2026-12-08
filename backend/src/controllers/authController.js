import { loginSchema } from '../validators/schemas.js';
import { loginAdmin } from '../services/authService.js';
import { checkRateLimit } from '../middlewares/rateLimiter.js';
import { successResponse } from '../utils/apiResponse.js';

export async function handleLogin(request) {
  checkRateLimit(request, {
    keyPrefix: 'auth-login',
    maxRequests: 10,
    windowMs: 15 * 60 * 1000,
    message: 'Too many login attempts. Please try again later.',
  });
  const body = await request.json();
  const parsed = loginSchema.parse(body);
  const result = await loginAdmin(parsed);
  return successResponse(result, 'Authenticated successfully');
}
