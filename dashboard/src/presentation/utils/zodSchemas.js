import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  email: z.string().trim().email('Please enter a valid email address'),
  subject: z.string().trim().min(2, 'Subject is required'),
  message: z.string().trim().min(5, 'Message must be at least 5 characters'),
});

export const loginFormSchema = z.object({
  email: z.string().trim().email('Valid email is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const projectFormSchema = z.object({
  titleEn: z.string().trim().min(1, 'English title is required'),
  titleAr: z.string().trim().min(1, 'Arabic title is required'),
  descriptionEn: z.string().trim().min(1, 'English description is required'),
  descriptionAr: z.string().trim().min(1, 'Arabic description is required'),
  longDescriptionEn: z.string().trim().optional().default(''),
  longDescriptionAr: z.string().trim().optional().default(''),
  highlightsEnText: z.string().trim().optional().default(''),
  highlightsArText: z.string().trim().optional().default(''),
  category: z.enum(['frontend', 'fullstack', 'ui', 'mobile']).default('frontend'),
  techStackText: z.string().trim().min(1, 'Enter at least one technology'),
  liveUrl: z.string().trim().optional().default(''),
  repoUrl: z.string().trim().optional().default(''),
  imageUrl: z.string().trim().optional().default(''),
  featured: z.boolean().default(false),
  order: z.coerce.number().default(0),
});

export const skillFormSchema = z.object({
  name: z.string().trim().min(1, 'Skill name is required'),
  category: z.enum(['frontend', 'backend', 'tools']).default('frontend'),
  proficiency: z.coerce.number().min(0).max(100),
  icon: z.string().trim().optional().default('Code2'),
  order: z.coerce.number().default(0),
});

export const experienceFormSchema = z.object({
  type: z.enum(['work', 'education', 'certification']).default('work'),
  titleEn: z.string().trim().min(1, 'English title is required'),
  titleAr: z.string().trim().min(1, 'Arabic title is required'),
  organizationEn: z.string().trim().min(1, 'English organization is required'),
  organizationAr: z.string().trim().min(1, 'Arabic organization is required'),
  locationEn: z.string().trim().optional().default(''),
  locationAr: z.string().trim().optional().default(''),
  periodEn: z.string().trim().min(1, 'English period is required'),
  periodAr: z.string().trim().min(1, 'Arabic period is required'),
  descriptionEn: z.string().trim().min(1, 'English description is required'),
  descriptionAr: z.string().trim().min(1, 'Arabic description is required'),
  technologiesText: z.string().trim().optional().default(''),
  current: z.boolean().default(false),
  order: z.coerce.number().default(0),
});

export const profileFormSchema = z.object({
  nameEn: z.string().trim().min(1, 'English name is required'),
  nameAr: z.string().trim().min(1, 'Arabic name is required'),
  titleEn: z.string().trim().min(1, 'English title is required'),
  titleAr: z.string().trim().min(1, 'Arabic title is required'),
  locationEn: z.string().trim().min(1, 'English location is required'),
  locationAr: z.string().trim().min(1, 'Arabic location is required'),
  availabilityEn: z.string().trim().min(1, 'English availability is required'),
  availabilityAr: z.string().trim().min(1, 'Arabic availability is required'),
  summaryEn: z.string().trim().min(1, 'English summary is required'),
  summaryAr: z.string().trim().min(1, 'Arabic summary is required'),
  educationEn: z.string().trim().optional().default(''),
  educationAr: z.string().trim().optional().default(''),
  email: z.string().trim().email('Valid email is required'),
  phone: z.string().trim().min(5, 'Phone is required'),
  github: z.string().trim().optional().default(''),
  linkedin: z.string().trim().optional().default(''),
  cvUrl: z.string().trim().optional().default('/Alaa_Qrajah_CV.pdf'),
  avatarUrl: z.string().trim().optional().default(''),
  crispWebsiteId: z.string().trim().optional().default('04f9cc01-d113-43e4-b5bc-a1e11a139934'),
  heroFocus: z.string().trim().optional().default('React.js & Clean Architecture'),
  heroDegree: z.string().trim().optional().default('Informatics Engineering'),
  heroStackText: z.string().trim().optional().default('React, Tailwind, Next.js, MongoDB'),
  heroBilingualText: z.string().trim().optional().default('AR (RTL), EN (LTR)'),
  heroCraftBadge: z.string().trim().optional().default('Clean UI Craft'),
  heroOpenToWork: z.boolean().optional().default(true),
  languages: z
    .array(
      z.object({
        nameEn: z.string().trim().min(1, 'Required'),
        nameAr: z.string().trim().min(1, 'مطلوب'),
        levelEn: z.string().trim().min(1, 'Required'),
        levelAr: z.string().trim().min(1, 'مطلوب'),
      })
    )
    .optional()
    .default([]),
  yearsExperience: z.coerce.number().min(0).default(2),
  projectsCount: z.coerce.number().min(0).default(12),
  certificationsCount: z.coerce.number().min(0).default(4),
  satisfactionRate: z.coerce.number().min(0).max(100).default(100),
});
