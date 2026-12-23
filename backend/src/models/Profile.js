import mongoose from 'mongoose';

const bilingualString = {
  en: { type: String, required: true, trim: true },
  ar: { type: String, required: true, trim: true },
};

const languageItemSchema = new mongoose.Schema(
  {
    nameEn: { type: String, required: true, trim: true },
    nameAr: { type: String, required: true, trim: true },
    levelEn: { type: String, required: true, trim: true },
    levelAr: { type: String, required: true, trim: true },
  },
  { _id: false }
);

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
    education: {
      en: {
        type: String,
        default: '3rd Year Informatics Engineering Student — Free University of Aleppo',
        trim: true,
      },
      ar: {
        type: String,
        default: 'طالب هندسة معلوماتية (السنة الثالثة) — جامعة حلب الحرة',
        trim: true,
      },
    },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    github: { type: String, default: '', trim: true },
    linkedin: { type: String, default: '', trim: true },
    cvUrl: { type: String, default: '/Alaa_Qrajah_CV.pdf', trim: true },
    avatarUrl: { type: String, default: '', trim: true },
    crispWebsiteId: {
      type: String,
      default: '04f9cc01-d113-43e4-b5bc-a1e11a139934',
      trim: true,
    },
    heroJson: {
      focus: { type: String, default: 'React.js & Clean Architecture', trim: true },
      degree: { type: String, default: 'Informatics Engineering', trim: true },
      stack: {
        type: [String],
        default: ['React', 'Tailwind', 'Next.js', 'MongoDB'],
      },
      bilingual: {
        type: [String],
        default: ['AR (RTL)', 'EN (LTR)'],
      },
      craftBadge: { type: String, default: 'Clean UI Craft', trim: true },
      openToWork: { type: Boolean, default: true },
    },
    languages: {
      type: [languageItemSchema],
      default: [
        {
          nameEn: 'Arabic',
          nameAr: 'العربية',
          levelEn: 'Native / Mother Tongue',
          levelAr: 'اللغة الأم',
        },
        {
          nameEn: 'English',
          nameAr: 'الإنجليزية',
          levelEn: 'Professional Working (Good)',
          levelAr: 'جيد جداً — تواصل تقني احترافي',
        },
      ],
    },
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
