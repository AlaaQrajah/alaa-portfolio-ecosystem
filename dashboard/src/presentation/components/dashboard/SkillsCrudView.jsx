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
          <h1 className="font-heading text-2xl font-extrabold gradient-text">
            {labels.title}
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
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
              <label
                className="block text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-secondary)' }}
              >
                {labels.fields.category}
              </label>
              <select
                {...register('category')}
                style={{
                  borderRadius: 'var(--radius-button)',
                  borderColor: 'var(--card-border)',
                  backgroundColor: 'color-mix(in srgb, var(--bg-surface) 24%, var(--bg-primary))',
                  color: 'var(--text-primary)',
                }}
                className="w-full border px-4 py-2.5 text-sm"
              >
                <option value="frontend">Frontend</option>
                <option value="backend">Backend &amp; Databases</option>
                <option value="tools">Programming &amp; Tools</option>
              </select>
            </div>
            <Input label={labels.fields.icon} {...register('icon')} />
          </div>

          <div className="space-y-1.5">
            <div
              className="flex justify-between text-xs font-semibold uppercase tracking-wider"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span>{labels.fields.proficiency}</span>
              <span className="font-mono" style={{ color: 'var(--accent-secondary)' }}>
                {proficiencyValue}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              {...register('proficiency')}
              className="w-full"
              style={{ accentColor: 'var(--accent-primary)' }}
            />
          </div>

          <Input type="number" label={labels.fields.order} {...register('order')} />

          <div
            className="flex justify-end gap-3 border-t pt-4"
            style={{ borderColor: 'var(--card-border)' }}
          >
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
