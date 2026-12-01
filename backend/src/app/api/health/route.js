import mongoose from 'mongoose';
import { dbConnect } from '../../../config/dbConnect.js';
import { successResponse } from '../../../utils/apiResponse.js';
import { withErrorHandler } from '../../../middlewares/errorHandler.js';

export const runtime = 'nodejs';

export const GET = withErrorHandler(async () => {
  let dbStatus = 'disconnected';
  try {
    await dbConnect();
    dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'connecting';
  } catch {
    dbStatus = 'offline';
  }

  return successResponse(
    {
      service: 'alaa-portfolio-headless-api',
      status: 'healthy',
      database: dbStatus,
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.round(process.uptime()),
    },
    'API health check passed'
  );
});
