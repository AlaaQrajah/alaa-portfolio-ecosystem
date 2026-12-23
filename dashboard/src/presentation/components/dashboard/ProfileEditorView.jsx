import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Save } from 'lucide-react';
import { profileFormSchema } from '../../utils/zodSchemas.js';
import Card from '../ui/Card.jsx';
import Input from '../ui/Input.jsx';
import Textarea from '../ui/Textarea.jsx';
import Button from '../ui/Button.jsx';

export function ProfileEditorView({ formDefaults, isSaving, onSubmitProfile, labels }) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(profileFormSchema),
    defaultValues: formDefaults,
  });

  const watchedAvatarUrl = watch('avatarUrl');

  useEffect(() => {
    reset(formDefaults);
  }, [formDefaults, reset]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold gradient-text">
          {labels.title}
        </h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
          {labels.subtitle}
        </p>
      </div>

      <Card>
        <form onSubmit={handleSubmit(onSubmitProfile)} className="space-y-6">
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

          <div className="grid gap-4 md:grid-cols-2 items-end">
            <Input label="LinkedIn URL" {...register('linkedin')} />
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <Input
                  label="Avatar Image URL (Optional)"
                  placeholder="https://avatars.githubusercontent.com/..."
                  {...register('avatarUrl')}
                />
              </div>
              {watchedAvatarUrl && (
                <img
                  src={watchedAvatarUrl}
                  alt="Avatar preview"
                  className="h-12 w-12 shrink-0 rounded-full object-cover border-2"
                  style={{ borderColor: 'var(--accent-secondary)' }}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Input type="number" label="Years Coding" {...register('yearsExperience')} />
            <Input type="number" label="Projects Count" {...register('projectsCount')} />
            <Input
              type="number"
              label="Certifications"
              {...register('certificationsCount')}
            />
            <Input type="number" label="Commitment (%)" {...register('satisfactionRate')} />
          </div>

          <Button type="submit" size="lg" isLoading={isSaving}>
            <Save className="h-4 w-4" />
            <span>{labels.saveBtn}</span>
          </Button>
        </form>
      </Card>
    </div>
  );
}

export default ProfileEditorView;
