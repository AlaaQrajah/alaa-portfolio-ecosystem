import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useDirection } from '../../hooks/useDirection';
import { useSkills } from '../../hooks/usePortfolioData';
import { useAdminMutations } from '../../hooks/useAdminMutations';
import { skillFormSchema } from '../../utils/zodSchemas';
import DataTable from '../../components/ui/DataTable';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';

const emptyDefaults = {
  name: '',
  category: 'frontend',
  proficiency: 85,
  icon: 'Code2',
  order: 0,
};

export function SkillsCrud() {
  const { t } = useDirection();
  const { data: skills = [] } = useSkills();
  const { createSkill, updateSkill, deleteSkill } = useAdminMutations();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(skillFormSchema),
    defaultValues: emptyDefaults,
  });

  const proficiencyValue = watch('proficiency');

  const openCreate = () => {
    setEditingItem(null);
    reset(emptyDefaults);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingItem(item);
    reset({
      name: item.name || '',
      category: item.category || 'frontend',
      proficiency: item.proficiency ?? 80,
      icon: item.icon || 'Code2',
      order: item.order ?? 0,
    });
    setModalOpen(true);
  };

  const onSubmit = async (values) => {
    if (editingItem?._id) {
      await updateSkill.mutateAsync({ id: editingItem._id, payload: values });
    } else {
      await createSkill.mutateAsync(values);
    }
    setModalOpen(false);
  };

  const handleDelete = (item) => {
    if (window.confirm(t.admin.common.confirmDelete)) {
      deleteSkill.mutate(item._id);
    }
  };

  const columns = useMemo(
    () => [
      {
        header: t.admin.skills.fields.name,
        accessorKey: 'name',
        cell: ({ getValue }) => (
          <span className="font-bold text-slate-900 dark:text-white">{getValue()}</span>
        ),
      },
      {
        header: t.admin.skills.fields.category,
        accessorKey: 'category',
        cell: ({ getValue }) => <Badge variant="indigo">{getValue()}</Badge>,
      },
      {
        header: t.admin.skills.fields.proficiency,
        accessorKey: 'proficiency',
        cell: ({ getValue }) => {
          const val = getValue();
          return (
            <div className="flex items-center gap-3 min-w-[140px]">
              <div className="h-2 flex-1 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-500"
                  style={{ width: `${val}%` }}
                />
              </div>
              <span className="font-mono text-xs font-bold text-cyan-600 dark:text-cyan-400">
                {val}%
              </span>
            </div>
          );
        },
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
    [t]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {t.admin.skills.title}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t.admin.skills.subtitle}
          </p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          <span>{t.admin.skills.add}</span>
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={skills}
        searchPlaceholder={t.admin.common.search}
        emptyText={t.admin.common.noData}
      />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingItem ? t.admin.skills.edit : t.admin.skills.add}
        maxWidth="max-w-lg"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label={t.admin.skills.fields.name}
            error={errors.name?.message}
            {...register('name')}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                {t.admin.skills.fields.category}
              </label>
              <select
                {...register('category')}
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-950/60 px-4 py-2.5 text-sm text-slate-900 dark:text-slate-100"
              >
                <option value="frontend">Frontend</option>
                <option value="backend">Backend &amp; Databases</option>
                <option value="tools">Programming &amp; Tools</option>
              </select>
            </div>
            <Input label={t.admin.skills.fields.icon} {...register('icon')} />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              <span>{t.admin.skills.fields.proficiency}</span>
              <span className="font-mono text-cyan-500">{proficiencyValue}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              {...register('proficiency')}
              className="w-full accent-cyan-500"
            />
          </div>

          <Input
            type="number"
            label={t.admin.skills.fields.order}
            {...register('order')}
          />

          <div className="flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800 pt-4">
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              {t.admin.common.cancel}
            </Button>
            <Button
              type="submit"
              isLoading={createSkill.isPending || updateSkill.isPending}
            >
              {t.admin.common.save}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default SkillsCrud;
