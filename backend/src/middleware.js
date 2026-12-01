import { NextResponse } from 'next/server';

const ALLOWED_HEADERS =
  'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Accept-Language, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization';

function resolveAllowedOrigin(requestOrigin) {
  const raw = process.env.CORS_ORIGIN || 'http://localhost:5173';
  const configured = raw
    .split(',')
    .map((item) => item.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  if (configured.includes('*')) {
    return requestOrigin || '*';
  }

  const normalizedRequestOrigin = (requestOrigin || '').replace(/\/+$/, '');
  if (normalizedRequestOrigin && configured.includes(normalizedRequestOrigin)) {
    return normalizedRequestOrigin;
  }

  return configured[0] || 'http://localhost:5173';
}

/**
 * Handles CORS headers and preflight OPTIONS requests across all /api/* routes
 * so both the React web client (local or Vercel) and future mobile clients connect cleanly.
 */
export function middleware(request) {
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
