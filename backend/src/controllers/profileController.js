import { profileSchema } from '../validators/schemas.js';
import { getPublicProfile, updateAdminProfile } from '../services/profileService.js';
import { verifyAdmin } from '../middlewares/verifyAdmin.js';
import { successResponse } from '../utils/apiResponse.js';

export async function handleGetProfile() {
  const profile = await getPublicProfile();
  return successResponse(profile, 'Profile retrieved successfully');
}

export async function handleUpdateProfile(request) {
  await verifyAdmin(request);
  const body = await request.json();
  const parsed = profileSchema.parse(body);
  const updated = await updateAdminProfile(parsed);
  return successResponse(updated, 'Profile updated successfully');
}
