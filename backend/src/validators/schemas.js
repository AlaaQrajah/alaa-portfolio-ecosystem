import { z } from 'zod';

const bilingualRequired = z.object({
  en: z.string().trim().min(1, 'English text is required'),
  ar: z.string().trim().min(1, 'Arabic text is required'),
});

const bilingualOptional = z
  .object({
    en: z.string().trim().optional().default(''),
    ar: z.string().trim().optional().default(''),
  })
  .optional()
  .default({ en: '', ar: '' });

export const loginSchema = z.object({
  email: z.string().trim().email('Valid email is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const profileSchema = z.object({
  name: bilingualRequired,
  title: bilingualRequired,
  location: bilingualRequired,
  availability: bilingualRequired,
  summary: bilingualRequired,
  education: bilingualOptional,
  email: z.string().trim().email('Valid email is required'),
  phone: z.string().trim().min(5, 'Phone number is required'),
  github: z.string().trim().optional().default(''),
  linkedin: z.string().trim().optional().default(''),
  cvUrl: z.string().trim().optional().default('/Alaa_Qrajah_CV.pdf'),
  avatarUrl: z.string().trim().optional().default(''),
  crispWebsiteId: z.string().trim().optional().default('04f9cc01-d113-43e4-b5bc-a1e11a139934'),
  heroJson: z
    .object({
      focus: z.string().trim().optional().default('React.js & Clean Architecture'),
      degree: z.string().trim().optional().default('Informatics Engineering'),
      stack: z.array(z.string().trim().min(1)).optional().default(['React', 'Tailwind', 'Next.js', 'MongoDB']),
      bilingual: z.array(z.string().trim().min(1)).optional().default(['AR (RTL)', 'EN (LTR)']),
      craftBadge: z.string().trim().optional().default('Clean UI Craft'),
      openToWork: z.boolean().optional().default(true),
    })
    .optional(),
  languages: z
    .array(
      z.object({
        nameEn: z.string().trim().min(1),
        nameAr: z.string().trim().min(1),
        levelEn: z.string().trim().min(1),
        levelAr: z.string().trim().min(1),
      })
    )
    .optional(),
  stats: z
    .object({
      yearsExperience: z.coerce.number().min(0).default(2),
      projectsCount: z.coerce.number().min(0).default(12),
      certificationsCount: z.coerce.number().min(0).default(4),
      satisfactionRate: z.coerce.number().min(0).max(100).default(100),
    })
    .optional(),
});

export const projectSchema = z.object({
  title: bilingualRequired,
  description: bilingualRequired,
  longDescription: bilingualOptional,
  category: z.enum(['frontend', 'fullstack', 'ui', 'mobile']).default('frontend'),
  techStack: z.array(z.string().trim().min(1)).min(1, 'At least one technology is required'),
  highlights: z
    .object({
      en: z.array(z.string().trim()).optional().default([]),
      ar: z.array(z.string().trim()).optional().default([]),
    })
    .optional()
    .default({ en: [], ar: [] }),
  liveUrl: z.string().trim().optional().default(''),
  repoUrl: z.string().trim().optional().default(''),
  imageUrl: z.string().trim().optional().default(''),
  featured: z.boolean().optional().default(false),
  order: z.coerce.number().optional().default(0),
});

export const skillSchema = z.object({
  name: z.string().trim().min(1, 'Skill name is required'),
  category: z.enum(['frontend', 'backend', 'tools']).default('frontend'),
  proficiency: z.coerce.number().min(0).max(100),
  icon: z.string().trim().optional().default('Code2'),
  order: z.coerce.number().optional().default(0),
});

export const experienceSchema = z.object({
  type: z.enum(['work', 'education', 'certification']).default('work'),
  title: bilingualRequired,
  organization: bilingualRequired,
  location: bilingualOptional,
  period: bilingualRequired,
  description: bilingualRequired,
  technologies: z.array(z.string().trim()).optional().default([]),
  current: z.boolean().optional().default(false),
  order: z.coerce.number().optional().default(0),
});

export const messageSchema = z.object({
  name: z.string().trim().min(2, 'Name is required'),
  email: z.string().trim().email('Valid email is required'),
  subject: z.string().trim().min(2, 'Subject is required'),
  message: z.string().trim().min(5, 'Message must be at least 5 characters'),
  website: z.string().trim().optional().default(''),
});

export const messagePatchSchema = z.object({
  isRead: z.boolean(),
});
