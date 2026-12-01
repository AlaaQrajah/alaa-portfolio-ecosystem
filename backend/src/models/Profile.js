import mongoose from 'mongoose';

const bilingualString = {
  en: { type: String, required: true, trim: true },
  ar: { type: String, required: true, trim: true },
};

const profileSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'primary_profile',
      unique: true,
    },
    name: bilingualString,
    title: bilingualString,
    location: bilingualString,
    availability: bilingualString,
    summary: bilingualString,
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    github: { type: String, default: '', trim: true },
    linkedin: { type: String, default: '', trim: true },
    cvUrl: { type: String, default: '/Alaa_Qrajah_CV.pdf', trim: true },
    avatarUrl: { type: String, default: '', trim: true },
    stats: {
      yearsExperience: { type: Number, default: 2 },
      projectsCount: { type: Number, default: 12 },
      certificationsCount: { type: Number, default: 4 },
      satisfactionRate: { type: Number, default: 100 },
    },
  },
  { timestamps: true }
);

export const Profile = mongoose.models.Profile || mongoose.model('Profile', profileSchema);
export default Profile;
