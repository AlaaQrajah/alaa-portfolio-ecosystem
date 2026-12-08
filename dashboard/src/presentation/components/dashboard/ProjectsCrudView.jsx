import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus } from 'lucide-react';
import { projectFormSchema } from '../../utils/zodSchemas.js';
import DataTable from '../ui/DataTable.jsx';
import Button from '../ui/Button.jsx';
import Modal from '../ui/Modal.jsx';
import Input from '../ui/Input.jsx';
import Textarea from '../ui/Textarea.jsx';

export function ProjectsCrudView({
  columns,
  projects = [],
  modalOpen,
  editingTitle,
  formDefaults,
  isSaving,
  onOpenCreate,
  onCloseModal,
  onSubmitForm,
  labels,
  commonLabels,
}) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(projectFormSchema),
    defaultValues: formDefaults,
  });

  const watchedImageUrl = watch('imageUrl');

  useEffect(() => {
    reset(formDefaults);
  }, [formDefaults, modalOpen, reset]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {labels.title}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {labels.subtitle}
          </p>
        </div>
        <Button onClick={onOpenCreate}>
          <Plus className="h-4 w-4" />
          <span>{labels.add}</span>
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={projects}
        searchPlaceholder={commonLabels.search}
        emptyText={commonLabels.noData}
      />

      <Modal isOpen={modalOpen} onClose={onCloseModal} title={editingTitle}>
        <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label={labels.fields.titleEn}
              error={errors.titleEn?.message}
              {...register('titleEn')}
            />
            <Input
              label={labels.fields.titleAr}
              dir="rtl"
              error={errors.titleAr?.message}
              {...register('titleAr')}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Textarea
              label={labels.fields.descEn}
              rows={3}
              error={errors.descriptionEn?.message}
              {...register('descriptionEn')}
            />
            <Textarea
              label={labels.fields.descAr}
              dir="rtl"
              rows={3}
              error={errors.descriptionAr?.message}
              {...register('descriptionAr')}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Textarea
              label={labels.fields.longDescEn}
              rows={3}
              {...register('longDescriptionEn')}
            />
            <Textarea
              label={labels.fields.longDescAr}
              dir="rtl"
              rows={3}
              {...register('longDescriptionAr')}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Textarea
              label="Engineering Highlights (EN — 1 per line)"
              rows={3}
              {...register('highlightsEnText')}
            />
            <Textarea
              label="أبرز المميزات (AR — سطر لكل نقطة)"
              dir="rtl"
              rows={3}
              {...register('highlightsArText')}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {labels.fields.category}
              </label>
              <select
                {...register('category')}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-950/60 px-4 py-2.5 text-sm text-slate-900 dark:text-slate-100"
              >
                <option value="frontend">Frontend</option>
                <option value="fullstack">Full-Stack</option>
                <option value="ui">UI Systems</option>
                <option value="mobile">Mobile</option>
              </select>
            </div>
            <Input
              label={labels.fields.techStack}
              error={errors.techStackText?.message}
              {...register('techStackText')}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Input label={labels.fields.liveUrl} {...register('liveUrl')} />
            <Input label={labels.fields.repoUrl} {...register('repoUrl')} />
            <Input type="number" label="Order" {...register('order')} />
          </div>

          <div className="space-y-2">
            <Input
              label="Cover Image URL (Optional)"
              placeholder="https://images.unsplash.com/..."
              {...register('imageUrl')}
            />
            {watchedImageUrl && (
              <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-100 dark:bg-slate-900">
                <img
                  src={watchedImageUrl}
                  alt="Project preview"
                  className="h-32 w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            )}
          </div>

          <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer">
            <input
              type="checkbox"
              {...register('featured')}
              className="h-4 w-4 rounded border-slate-300 text-cyan-500 focus:ring-cyan-500"
            />
            <span>{labels.fields.featured}</span>
          </label>

          <div className="flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800 pt-4">
            <Button variant="ghost" onClick={onCloseModal}>
              {commonLabels.cancel}
            </Button>
            <Button type="submit" isLoading={isSaving}>
              {commonLabels.save}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default ProjectsCrudView;
