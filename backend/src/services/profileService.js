import { dbConnect } from '../config/dbConnect.js';
import Profile from '../models/Profile.js';
import { seedData } from '../seeds/seedDatabase.js';

export async function getPublicProfile() {
  await dbConnect();
  let profile = await Profile.findOne({ singletonKey: 'primary_profile' }).lean();
  if (!profile) {
    profile = await Profile.create(seedData.profile);
    profile = profile.toObject();
  }
  return profile;
}

export async function updateAdminProfile(payload) {
  await dbConnect();
  const updated = await Profile.findOneAndUpdate(
    { singletonKey: 'primary_profile' },
    { $set: payload },
    { returnDocument: 'after', upsert: true, runValidators: true }
  ).lean();
  return updated;
}
