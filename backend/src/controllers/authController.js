import { loginSchema } from '../validators/schemas.js';
import { loginAdmin } from '../services/authService.js';
import { successResponse } from '../utils/apiResponse.js';

export async function handleLogin(request) {
  const body = await request.json();
  const parsed = loginSchema.parse(body);
  const result = await loginAdmin(parsed);
  return successResponse(result, 'Authenticated successfully');
}
