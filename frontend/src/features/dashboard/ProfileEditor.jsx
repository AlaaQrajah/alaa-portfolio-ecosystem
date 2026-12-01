import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Save } from 'lucide-react';
import { useDirection } from '../../hooks/useDirection';
import { useProfile } from '../../hooks/usePortfolioData';
import { useAdminMutations } from '../../hooks/useAdminMutations';
import { profileFormSchema } from '../../utils/zodSchemas';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import Button from '../../components/ui/Button';

export function ProfileEditor() {
  const { t } = useDirection();
  const { data: profile } = useProfile();
  const { updateProfile } = useAdminMutations();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(profileFormSchema),
  });

  useEffect(() => {
    if (!profile) return;
    reset({
      nameEn: profile.name?.en || '',
      nameAr: profile.name?.ar || '',
      titleEn: profile.title?.en || '',
      titleAr: profile.title?.ar || '',
      locationEn: profile.location?.en || '',
      locationAr: profile.location?.ar || '',
      availabilityEn: profile.availability?.en || '',
      availabilityAr: profile.availability?.ar || '',
      summaryEn: profile.summary?.en || '',
      summaryAr: profile.summary?.ar || '',
      email: profile.email || '',
      phone: profile.phone || '',
      github: profile.github || '',
      linkedin: profile.linkedin || '',
      cvUrl: profile.cvUrl || '/Alaa_Qrajah_CV.pdf',
      yearsExperience: profile.stats?.yearsExperience ?? 2,
      projectsCount: profile.stats?.projectsCount ?? 12,
      certificationsCount: profile.stats?.certificationsCount ?? 4,
      satisfactionRate: profile.stats?.satisfactionRate ?? 100,
    });
  }, [profile, reset]);

  const onSubmit = (values) => {
    updateProfile.mutate({
      name: { en: values.nameEn, ar: values.nameAr },
      title: { en: values.titleEn, ar: values.titleAr },
      location: { en: values.locationEn, ar: values.locationAr },
      availability: { en: values.availabilityEn, ar: values.availabilityAr },
      summary: { en: values.summaryEn, ar: values.summaryAr },
      email: values.email,
      phone: values.phone,
      github: values.github,
      linkedin: values.linkedin,
      cvUrl: values.cvUrl,
      stats: {
        yearsExperience: values.yearsExperience,
        projectsCount: values.projectsCount,
        certificationsCount: values.certificationsCount,
        satisfactionRate: values.satisfactionRate,
      },
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          {t.admin.profile.title}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t.admin.profile.subtitle}
        </p>
      </div>

      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <Input
              label="Full Name (EN)"
              error={errors.nameEn?.message}
              {...register('nameEn')}
            />
            <Input
              label="الاسم الكامل (AR)"
              dir="rtl"
              error={errors.nameAr?.message}
              {...register('nameAr')}
            />
            <Input
              label="Professional Title (EN)"
              error={errors.titleEn?.message}
              {...register('titleEn')}
            />
            <Input
              label="المسمى الوظيفي (AR)"
              dir="rtl"
              error={errors.titleAr?.message}
              {...register('titleAr')}
            />
            <Input
              label="Location (EN)"
              error={errors.locationEn?.message}
              {...register('locationEn')}
            />
            <Input
              label="الموقع (AR)"
              dir="rtl"
              error={errors.locationAr?.message}
              {...register('locationAr')}
            />
            <Input
              label="Availability Badge (EN)"
              error={errors.availabilityEn?.message}
              {...register('availabilityEn')}
            />
            <Input
              label="حالة التفرغ (AR)"
              dir="rtl"
              error={errors.availabilityAr?.message}
              {...register('availabilityAr')}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Textarea
              label="Bio Summary (EN)"
              rows={4}
              error={errors.summaryEn?.message}
              {...register('summaryEn')}
            />
            <Textarea
              label="النبذة التعريفية (AR)"
              dir="rtl"
              rows={4}
              error={errors.summaryAr?.message}
              {...register('summaryAr')}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Input label="Email" error={errors.email?.message} {...register('email')} />
            <Input label="Phone" error={errors.phone?.message} {...register('phone')} />
            <Input label="GitHub URL" {...register('github')} />
            <Input label="CV File Path" {...register('cvUrl')} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Input
              type="number"
              label="Years Coding"
              {...register('yearsExperience')}
            />
            <Input
              type="number"
              label="Projects Count"
              {...register('projectsCount')}
            />
            <Input
              type="number"
              label="Certifications"
              {...register('certificationsCount')}
            />
            <Input
              type="number"
              label="Commitment (%)"
              {...register('satisfactionRate')}
            />
          </div>

          <Button type="submit" size="lg" isLoading={updateProfile.isPending}>
            <Save className="h-4 w-4" />
            <span>{t.admin.profile.saveBtn}</span>
          </Button>
        </form>
      </Card>
    </div>
  );
}

export default ProfileEditor;
