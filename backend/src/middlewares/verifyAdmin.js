import { verifyToken } from '../utils/jwtHelper.js';

export class HttpError extends Error {
  constructor(message, status = 500, details = null) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.details = details;
  }
}

/**
 * Verifies the Bearer JWT token from the Authorization header and confirms
 * the caller has the admin role.
 */
export async function verifyAdmin(request) {
  const authHeader = request.headers.get('authorization') || '';
  if (!authHeader.startsWith('Bearer ')) {
    throw new HttpError('Authentication token missing', 401);
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    throw new HttpError('Authentication token empty', 401);
  }

  let payload;
  try {
    payload = await verifyToken(token);
  } catch {
    throw new HttpError('Invalid or expired authentication token', 401);
  }

  if (!payload || payload.role !== 'admin') {
    throw new HttpError('Insufficient permissions', 403);
  }

  return payload;
}
