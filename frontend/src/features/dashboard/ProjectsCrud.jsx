import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Pencil, Plus, Star, Trash2 } from 'lucide-react';
import { useDirection } from '../../hooks/useDirection';
import { useProjects } from '../../hooks/usePortfolioData';
import { useAdminMutations } from '../../hooks/useAdminMutations';
import { pickLocalized } from '../../lib/utils';
import { projectFormSchema } from '../../utils/zodSchemas';
import DataTable from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';

const emptyDefaults = {
  titleEn: '',
  titleAr: '',
  descriptionEn: '',
  descriptionAr: '',
  longDescriptionEn: '',
  longDescriptionAr: '',
  highlightsEnText: '',
  highlightsArText: '',
  category: 'frontend',
  techStackText: 'React.js, Tailwind CSS',
  liveUrl: '',
  repoUrl: 'https://github.com/AlaaQrajah',
  featured: false,
  order: 0,
};

export function ProjectsCrud() {
  const { lang, t } = useDirection();
  const { data: projects = [] } = useProjects();
  const { createProject, updateProject, deleteProject } = useAdminMutations();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(projectFormSchema),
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
      titleEn: item.title?.en || '',
      titleAr: item.title?.ar || '',
      descriptionEn: item.description?.en || '',
      descriptionAr: item.description?.ar || '',
      longDescriptionEn: item.longDescription?.en || '',
      longDescriptionAr: item.longDescription?.ar || '',
      highlightsEnText: (item.highlights?.en || []).join('\n'),
      highlightsArText: (item.highlights?.ar || []).join('\n'),
      category: item.category || 'frontend',
      techStackText: (item.techStack || []).join(', '),
      liveUrl: item.liveUrl || '',
      repoUrl: item.repoUrl || '',
      featured: Boolean(item.featured),
      order: item.order ?? 0,
    });
    setModalOpen(true);
  };

  const onSubmit = async (values) => {
    const payload = {
      title: { en: values.titleEn, ar: values.titleAr },
      description: { en: values.descriptionEn, ar: values.descriptionAr },
      longDescription: {
        en: values.longDescriptionEn,
        ar: values.longDescriptionAr,
      },
      highlights: {
        en: (values.highlightsEnText || '')
          .split(/\r?\n/)
          .map((s) => s.trim())
          .filter(Boolean),
        ar: (values.highlightsArText || '')
          .split(/\r?\n/)
          .map((s) => s.trim())
          .filter(Boolean),
      },
      category: values.category,
      techStack: values.techStackText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      liveUrl: values.liveUrl,
      repoUrl: values.repoUrl,
      featured: values.featured,
      order: values.order,
    };

    if (editingItem?._id) {
      await updateProject.mutateAsync({ id: editingItem._id, payload });
    } else {
      await createProject.mutateAsync(payload);
    }
    setModalOpen(false);
  };

  const handleDelete = (item) => {
    if (window.confirm(t.admin.common.confirmDelete)) {
      deleteProject.mutate(item._id);
    }
  };

  const columns = useMemo(
    () => [
      {
        header: 'Title',
        accessorFn: (row) => pickLocalized(row.title, lang),
        cell: ({ row }) => (
          <div className="space-y-0.5">
            <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              {pickLocalized(row.original.title, lang)}
              {row.original.featured && <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />}
            </p>
            <p className="text-xs text-slate-500 line-clamp-1">
              {pickLocalized(row.original.description, lang)}
            </p>
          </div>
        ),
      },
      {
        header: 'Category',
        accessorKey: 'category',
        cell: ({ getValue }) => <Badge variant="cyan">{getValue()}</Badge>,
      },
      {
        header: 'Tech Stack',
        accessorFn: (row) => (row.techStack || []).join(', '),
        cell: ({ row }) => (
          <div className="flex flex-wrap gap-1 max-w-xs">
            {(row.original.techStack || []).slice(0, 3).map((tech) => (
              <Badge key={tech} className="text-[11px] py-0.5 px-2">
                {tech}
              </Badge>
            ))}
          </div>
        ),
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
            {t.admin.projects.title}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t.admin.projects.subtitle}
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          <span>{t.admin.projects.add}</span>
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={projects}
        searchPlaceholder={t.admin.common.search}
        emptyText={t.admin.common.noData}
      />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? t.admin.projects.edit : t.admin.projects.add}
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label={t.admin.projects.fields.titleEn}
              error={errors.titleEn?.message}
              {...register('titleEn')}
            />
            <Input
              label={t.admin.projects.fields.titleAr}
              dir="rtl"
              error={errors.titleAr?.message}
              {...register('titleAr')}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Textarea
              label={t.admin.projects.fields.descEn}
              rows={3}
              error={errors.descriptionEn?.message}
              {...register('descriptionEn')}
            />
            <Textarea
              label={t.admin.projects.fields.descAr}
              dir="rtl"
              rows={3}
              error={errors.descriptionAr?.message}
              {...register('descriptionAr')}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Textarea
              label={t.admin.projects.fields.longDescEn}
              rows={3}
              {...register('longDescriptionEn')}
            />
            <Textarea
              label={t.admin.projects.fields.longDescAr}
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
                {t.admin.projects.fields.category}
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
              label={t.admin.projects.fields.techStack}
              error={errors.techStackText?.message}
              {...register('techStackText')}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Input label={t.admin.projects.fields.liveUrl} {...register('liveUrl')} />
            <Input label={t.admin.projects.fields.repoUrl} {...register('repoUrl')} />
            <Input type="number" label="Order" {...register('order')} />
          </div>

          <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer">
            <input
              type="checkbox"
              {...register('featured')}
              className="h-4 w-4 rounded border-slate-300 text-cyan-500 focus:ring-cyan-500"
            />
            <span>{t.admin.projects.fields.featured}</span>
          </label>

          <div className="flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800 pt-4">
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              {t.admin.common.cancel}
            </Button>
            <Button
              type="submit"
              isLoading={createProject.isPending || updateProject.isPending}
            >
              {t.admin.common.save}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default ProjectsCrud;
