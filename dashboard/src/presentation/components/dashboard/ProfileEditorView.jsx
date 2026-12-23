import { useEffect } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Save, Trash2 } from 'lucide-react';
import { profileFormSchema } from '../../utils/zodSchemas.js';
import Card from '../ui/Card.jsx';
import Input from '../ui/Input.jsx';
import Textarea from '../ui/Textarea.jsx';
import Button from '../ui/Button.jsx';

export function ProfileEditorView({ formDefaults, isSaving, onSubmitProfile, labels }) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(profileFormSchema),
    defaultValues: formDefaults,
  });

  const { fields: languageFields, append, remove } = useFieldArray({
    control,
    name: 'languages',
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
        <form onSubmit={handleSubmit(onSubmitProfile)} className="space-y-8">
          {/* Identity & Location */}
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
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
            <Input label="Academic Track (EN)" {...register('educationEn')} />
            <Input label="المسار الأكاديمي (AR)" dir="rtl" {...register('educationAr')} />
          </div>

          <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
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

          {/* Contact, Social Links & Avatar */}
          <div className="grid gap-4 grid-cols-1 xs:grid-cols-2 lg:grid-cols-4">
            <Input label="Email" error={errors.email?.message} {...register('email')} />
            <Input label="Phone / WhatsApp" error={errors.phone?.message} {...register('phone')} />
            <Input label="GitHub URL" {...register('github')} />
            <Input label="CV File Path" {...register('cvUrl')} />
          </div>

          <div className="grid gap-4 grid-cols-1 md:grid-cols-3 items-end">
            <Input label="LinkedIn URL" {...register('linkedin')} />
            <Input
              label="Crisp Live Chat Website ID"
              placeholder="04f9cc01-d113-43e4-b5bc-a1e11a139934"
              {...register('crispWebsiteId')}
            />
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

          {/* Hero JSON Code Card Editor */}
          <div
            className="space-y-4 border-t pt-6"
            style={{ borderColor: 'var(--card-border)' }}
          >
            <h2 className="font-heading text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--accent-secondary)' }}>
              Hero Profile Card (developer.profile.json)
            </h2>
            <div className="grid gap-4 grid-cols-1 xs:grid-cols-2 lg:grid-cols-3">
              <Input label="Primary Focus" {...register('heroFocus')} />
              <Input label="Academic Degree" {...register('heroDegree')} />
              <Input label="Craft Tag" {...register('heroCraftBadge')} />
              <Input
                label="Stack (comma separated)"
                placeholder="React, Tailwind, Next.js, MongoDB"
                {...register('heroStackText')}
              />
              <Input
                label="Bilingual Tags (comma separated)"
                placeholder="AR (RTL), EN (LTR)"
                {...register('heroBilingualText')}
              />
              <label className="flex items-center gap-2.5 pt-5 text-sm font-semibold cursor-pointer" style={{ color: 'var(--text-primary)' }}>
                <input
                  type="checkbox"
                  {...register('heroOpenToWork')}
                  className="h-4 w-4 rounded"
                />
                <span>openToWork: true</span>
              </label>
            </div>
          </div>

          {/* Dynamic Languages Manager (Add / Edit / Delete) */}
          <div
            className="space-y-4 border-t pt-6"
            style={{ borderColor: 'var(--card-border)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-heading text-sm font-bold uppercase tracking-wider" style={{ color: 'var(--accent-secondary)' }}>
                Languages Section (Add / Edit / Delete)
              </h2>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() =>
                  append({
                    nameEn: 'New Language',
                    nameAr: 'لغة جديدة',
                    levelEn: 'Intermediate',
                    levelAr: 'متوسط',
                  })
                }
              >
                <Plus className="h-4 w-4" />
                <span>Add Language</span>
              </Button>
            </div>

            <div className="space-y-3">
              {languageFields.map((field, index) => (
                <div
                  key={field.id}
                  className="grid gap-3 grid-cols-1 xs:grid-cols-2 lg:grid-cols-5 items-end rounded-xl border p-3.5"
                  style={{ borderColor: 'var(--card-border)' }}
                >
                  <Input
                    label="Language (EN)"
                    error={errors.languages?.[index]?.nameEn?.message}
                    {...register(`languages.${index}.nameEn`)}
                  />
                  <Input
                    label="اللغة (AR)"
                    dir="rtl"
                    error={errors.languages?.[index]?.nameAr?.message}
                    {...register(`languages.${index}.nameAr`)}
                  />
                  <Input
                    label="Level (EN)"
                    error={errors.languages?.[index]?.levelEn?.message}
                    {...register(`languages.${index}.levelEn`)}
                  />
                  <Input
                    label="المستوى (AR)"
                    dir="rtl"
                    error={errors.languages?.[index]?.levelAr?.message}
                    {...register(`languages.${index}.levelAr`)}
                  />
                  <Button
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={() => remove(index)}
                    className="w-full lg:w-auto"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>Delete</span>
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Numbers */}
          <div
            className="grid gap-4 grid-cols-1 xs:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 border-t pt-6"
            style={{ borderColor: 'var(--card-border)' }}
          >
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
