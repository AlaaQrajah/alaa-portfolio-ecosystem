import { dbConnect } from '../../../config/dbConnect.js';
import User from '../../../models/User.js';
import { runSeed } from '../../../seeds/seedDatabase.js';
import { verifyAdmin } from '../../../middlewares/verifyAdmin.js';
import { withErrorHandler } from '../../../middlewares/errorHandler.js';
import { successResponse } from '../../../utils/apiResponse.js';

export const runtime = 'nodejs';

export const POST = withErrorHandler(async (request) => {
  await dbConnect();
  const userCount = await User.countDocuments();
  if (userCount > 0) {
    await verifyAdmin(request);
  }
  const summary = await runSeed({ reset: true });
  return successResponse(summary, 'Database seeded successfully with CV data');
});
