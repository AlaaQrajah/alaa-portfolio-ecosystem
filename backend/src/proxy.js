import { NextResponse } from 'next/server';

const ALLOWED_HEADERS =
  'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Accept-Language, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization';

function normalizeOrigin(url) {
  return String(url || '').trim().replace(/\/+$/, '');
}

function resolveAllowedOrigin(requestOrigin) {
  const candidates = [
    process.env.FRONTEND_URL || 'http://localhost:5173',
    process.env.DASHBOARD_URL || 'http://localhost:5174',
    ...(process.env.CORS_ORIGIN || '').split(','),
  ]
    .map(normalizeOrigin)
    .filter(Boolean);

  if (candidates.includes('*')) {
    return requestOrigin || '*';
  }

  const normalizedRequestOrigin = normalizeOrigin(requestOrigin);
  if (normalizedRequestOrigin && candidates.includes(normalizedRequestOrigin)) {
    return normalizedRequestOrigin;
  }

  return candidates[0] || 'http://localhost:5173';
}

/**
 * Handles CORS headers and preflight OPTIONS requests across all /api/* routes,
 * whitelisting both FRONTEND_URL and DASHBOARD_URL (plus optional CORS_ORIGIN).
 * Uses Next.js 16 `proxy` convention.
 */
export function proxy(request) {
  const requestOrigin = request.headers.get('origin');
  const originToReturn = resolveAllowedOrigin(requestOrigin);

  if (request.method === 'OPTIONS') {
    return new NextResponse(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': originToReturn,
        'Access-Control-Allow-Methods': 'GET,DELETE,PATCH,POST,PUT,OPTIONS',
        'Access-Control-Allow-Headers': ALLOWED_HEADERS,
        'Access-Control-Allow-Credentials': 'true',
        'Access-Control-Max-Age': '86400',
        Vary: 'Origin',
      },
    });
  }

  const response = NextResponse.next();
  response.headers.set('Access-Control-Allow-Origin', originToReturn);
  response.headers.set('Access-Control-Allow-Methods', 'GET,DELETE,PATCH,POST,PUT,OPTIONS');
  response.headers.set('Access-Control-Allow-Headers', ALLOWED_HEADERS);
  response.headers.set('Access-Control-Allow-Credentials', 'true');
  response.headers.set('Vary', 'Origin');
  return response;
}

export const config = {
  matcher: '/api/:path*',
};
