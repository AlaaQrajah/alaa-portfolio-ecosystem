import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus } from 'lucide-react';
import { skillFormSchema } from '../../utils/zodSchemas.js';
import DataTable from '../ui/DataTable.jsx';
import Button from '../ui/Button.jsx';
import Modal from '../ui/Modal.jsx';
import Input from '../ui/Input.jsx';

export function SkillsCrudView({
  columns,
  skills = [],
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
    resolver: zodResolver(skillFormSchema),
    defaultValues: formDefaults,
  });

  useEffect(() => {
    reset(formDefaults);
  }, [formDefaults, modalOpen, reset]);

  const proficiencyValue = watch('proficiency');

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
        data={skills}
        searchPlaceholder={commonLabels.search}
        emptyText={commonLabels.noData}
      />

      <Modal isOpen={modalOpen} onClose={onCloseModal} title={editingTitle} maxWidth="max-w-lg">
        <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-4">
          <Input
            label={labels.fields.name}
            error={errors.name?.message}
            {...register('name')}
          />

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
                <option value="backend">Backend &amp; Databases</option>
                <option value="tools">Programming &amp; Tools</option>
              </select>
            </div>
            <Input label={labels.fields.icon} {...register('icon')} />
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              <span>{labels.fields.proficiency}</span>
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

          <Input type="number" label={labels.fields.order} {...register('order')} />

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

export default SkillsCrudView;
