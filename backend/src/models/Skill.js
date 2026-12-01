import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: ['frontend', 'backend', 'tools'],
      default: 'frontend',
    },
    proficiency: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
      default: 80,
    },
    icon: {
      type: String,
      default: 'Code2',
      trim: true,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export const Skill = mongoose.models.Skill || mongoose.model('Skill', skillSchema);
export default Skill;
