import mongoose from 'mongoose';

const bilingualString = {
  en: { type: String, required: true, trim: true },
  ar: { type: String, required: true, trim: true },
};

const experienceSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['work', 'education', 'certification'],
      required: true,
      default: 'work',
    },
    title: bilingualString,
    organization: bilingualString,
    location: {
      en: { type: String, default: '', trim: true },
      ar: { type: String, default: '', trim: true },
    },
    period: bilingualString,
    description: bilingualString,
    technologies: [{ type: String, trim: true }],
    current: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Experience =
  mongoose.models.Experience || mongoose.model('Experience', experienceSchema);
export default Experience;
