import mongoose from 'mongoose';

const bilingualString = {
  en: { type: String, required: true, trim: true },
  ar: { type: String, required: true, trim: true },
};

const projectSchema = new mongoose.Schema(
  {
    title: bilingualString,
    description: bilingualString,
    longDescription: {
      en: { type: String, default: '', trim: true },
      ar: { type: String, default: '', trim: true },
    },
    category: {
      type: String,
      enum: ['frontend', 'fullstack', 'ui', 'mobile'],
      default: 'frontend',
    },
    techStack: [{ type: String, trim: true }],
    highlights: {
      en: [{ type: String, trim: true }],
      ar: [{ type: String, trim: true }],
    },
    liveUrl: { type: String, default: '', trim: true },
    repoUrl: { type: String, default: '', trim: true },
    imageUrl: { type: String, default: '', trim: true },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Project = mongoose.models.Project || mongoose.model('Project', projectSchema);
export default Project;
