import { NextResponse } from 'next/server';

/**
 * Standardized JSON response envelope shared across web and mobile clients:
 * { success: boolean, message: string, data: any, meta?: object }
 */
export function successResponse(data = null, message = 'OK', status = 200, meta = undefined) {
  const payload = {
    success: true,
    message,
    data,
  };
  if (meta !== undefined) {
    payload.meta = meta;
  }
  return NextResponse.json(payload, { status });
}

export function createdResponse(data = null, message = 'Resource created successfully', meta = undefined) {
  return successResponse(data, message, 201, meta);
}

export function errorResponse(message = 'An error occurred', status = 500, data = null, meta = undefined) {
  const payload = {
    success: false,
    message,
    data,
  };
  if (meta !== undefined) {
    payload.meta = meta;
  }
  return NextResponse.json(payload, { status });
}
