import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useDirection } from '../../hooks/useDirection';
import { useExperience } from '../../hooks/usePortfolioData';
import { useAdminMutations } from '../../hooks/useAdminMutations';
import { pickLocalized } from '../../lib/utils';
import { experienceFormSchema } from '../../utils/zodSchemas';
import DataTable from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';

const emptyDefaults = {
  type: 'work',
  titleEn: '',
  titleAr: '',
  organizationEn: '',
  organizationAr: '',
  locationEn: '',
  locationAr: '',
  periodEn: '',
  periodAr: '',
  descriptionEn: '',
  descriptionAr: '',
  technologiesText: '',
  current: false,
  order: 0,
};

export function ExperienceCrud() {
  const { lang, t } = useDirection();
  const { data: items = [] } = useExperience();
  const { createExperience, updateExperience, deleteExperience } = useAdminMutations();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(experienceFormSchema),
    defaultValues: emptyDefaults,
  });

  const openCreate = () => {
    setEditingItem(null);
    reset(emptyDefaults);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingItem(item);
    reset({
      type: item.type || 'work',
      titleEn: item.title?.en || '',
      titleAr: item.title?.ar || '',
      organizationEn: item.organization?.en || '',
      organizationAr: item.organization?.ar || '',
      locationEn: item.location?.en || '',
      locationAr: item.location?.ar || '',
      periodEn: item.period?.en || '',
      periodAr: item.period?.ar || '',
      descriptionEn: item.description?.en || '',
      descriptionAr: item.description?.ar || '',
      technologiesText: (item.technologies || []).join(', '),
      current: Boolean(item.current),
      order: item.order ?? 0,
    });
    setModalOpen(true);
  };

  const onSubmit = async (values) => {
    const payload = {
      type: values.type,
      title: { en: values.titleEn, ar: values.titleAr },
      organization: { en: values.organizationEn, ar: values.organizationAr },
      location: { en: values.locationEn, ar: values.locationAr },
      period: { en: values.periodEn, ar: values.periodAr },
      description: { en: values.descriptionEn, ar: values.descriptionAr },
      technologies: values.technologiesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      current: values.current,
      order: values.order,
    };

    if (editingItem?._id) {
      await updateExperience.mutateAsync({ id: editingItem._id, payload });
    } else {
      await createExperience.mutateAsync(payload);
    }
    setModalOpen(false);
  };

  const handleDelete = (item) => {
    if (window.confirm(t.admin.common.confirmDelete)) {
      deleteExperience.mutate(item._id);
    }
  };

  const columns = useMemo(
    () => [
      {
        header: 'Title',
        accessorFn: (row) => pickLocalized(row.title, lang),
        cell: ({ row }) => (
          <div>
            <p className="font-bold text-slate-900 dark:text-white">
              {pickLocalized(row.original.title, lang)}
            </p>
            <p className="text-xs text-slate-500">
              {pickLocalized(row.original.organization, lang)}
            </p>
          </div>
        ),
      },
      {
        header: 'Type',
        accessorKey: 'type',
        cell: ({ getValue }) => (
          <Badge variant={getValue() === 'certification' ? 'emerald' : 'cyan'}>
            {getValue()}
          </Badge>
        ),
      },
      {
        header: 'Period',
        accessorFn: (row) => pickLocalized(row.period, lang),
      },
      {
        header: t.admin.common.actions,
        id: 'actions',
        enableSorting: false,
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openEdit(row.original)}
              className="rounded-lg p-2 text-slate-500 hover:bg-cyan-500/10 hover:text-cyan-500 transition-colors cursor-pointer"
              aria-label="Edit"
            >
              <Pencil className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleDelete(row.original)}
              className="rounded-lg p-2 text-slate-500 hover:bg-rose-500/10 hover:text-rose-500 transition-colors cursor-pointer"
              aria-label="Delete"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ),
      },
    ],
    [lang, t]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {t.admin.experience.title}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t.admin.experience.subtitle}
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          <span>{t.admin.experience.add}</span>
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={items}
        searchPlaceholder={t.admin.common.search}
        emptyText={t.admin.common.noData}
      />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? t.admin.experience.edit : t.admin.experience.add}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {t.admin.experience.fields.type}
              </label>
              <select
                {...register('type')}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-950/60 px-4 py-2.5 text-sm text-slate-900 dark:text-slate-100"
              >
                <option value="work">Work Experience</option>
                <option value="education">Education</option>
                <option value="certification">Certification</option>
              </select>
            </div>
            <Input type="number" label="Order" {...register('order')} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label={t.admin.experience.fields.titleEn}
              error={errors.titleEn?.message}
              {...register('titleEn')}
            />
            <Input
              label={t.admin.experience.fields.titleAr}
              dir="rtl"
              error={errors.titleAr?.message}
              {...register('titleAr')}
            />
            <Input
              label={t.admin.experience.fields.orgEn}
              error={errors.organizationEn?.message}
              {...register('organizationEn')}
            />
            <Input
              label={t.admin.experience.fields.orgAr}
              dir="rtl"
              error={errors.organizationAr?.message}
              {...register('organizationAr')}
            />
            <Input
              label={t.admin.experience.fields.periodEn}
              error={errors.periodEn?.message}
              {...register('periodEn')}
            />
            <Input
              label={t.admin.experience.fields.periodAr}
              dir="rtl"
              error={errors.periodAr?.message}
              {...register('periodAr')}
            />
            <Input label={t.admin.experience.fields.locationEn} {...register('locationEn')} />
            <Input
              label={t.admin.experience.fields.locationAr}
              dir="rtl"
              {...register('locationAr')}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Textarea
              label={t.admin.experience.fields.descEn}
              rows={3}
              error={errors.descriptionEn?.message}
              {...register('descriptionEn')}
            />
            <Textarea
              label={t.admin.experience.fields.descAr}
              dir="rtl"
              rows={3}
              error={errors.descriptionAr?.message}
              {...register('descriptionAr')}
            />
          </div>

          <Input
            label={t.admin.experience.fields.technologies}
            {...register('technologiesText')}
          />

          <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer">
            <input
              type="checkbox"
              {...register('current')}
              className="h-4 w-4 rounded border-slate-300 text-cyan-500 focus:ring-cyan-500"
            />
            <span>{t.admin.experience.fields.current}</span>
          </label>

          <div className="flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800 pt-4">
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              {t.admin.common.cancel}
            </Button>
            <Button
              type="submit"
              isLoading={createExperience.isPending || updateExperience.isPending}
            >
              {t.admin.common.save}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default ExperienceCrud;
