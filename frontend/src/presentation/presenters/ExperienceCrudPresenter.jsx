import { useCallback, useMemo, useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import {
  mapExperienceToFormDto,
  mapFormDtoToExperiencePayload,
  resolveLocalizedText,
  useAdminMutations,
  useExperience,
} from '../../core/index.js';
import { useDirection } from './useDirection.js';
import Badge from '../components/ui/Badge.jsx';
import ExperienceCrudView from '../components/dashboard/ExperienceCrudView.jsx';

const isObjectId = (id) => /^[a-f0-9]{24}$/i.test(String(id || ''));

export function ExperienceCrudPresenter() {
  const { lang, t } = useDirection();
  const { data: items = [] } = useExperience();
  const { createExperience, updateExperience, deleteExperience } = useAdminMutations();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const openCreate = useCallback(() => {
    setEditingItem(null);
    setModalOpen(true);
  }, []);

  const openEdit = useCallback((item) => {
    if (!isObjectId(item?._id)) {
      toast.error('Fallback preview item cannot be edited. Seed MongoDB from Overview first.');
      return;
    }
    setEditingItem(item);
    setModalOpen(true);
  }, []);

  const handleDelete = useCallback(
    (item) => {
      if (!isObjectId(item?._id)) {
        toast.error('Fallback preview item cannot be deleted. Seed MongoDB from Overview first.');
        return;
      }
      if (window.confirm(t.admin.common.confirmDelete)) {
        deleteExperience.mutate(item._id);
      }
    },
    [deleteExperience, t.admin.common.confirmDelete]
  );

  const handleSubmit = async (values) => {
    const payload = mapFormDtoToExperiencePayload(values);
    if (editingItem?._id) {
      await updateExperience.mutateAsync({ id: editingItem._id, payload });
    } else {
      await createExperience.mutateAsync(payload);
    }
    setModalOpen(false);
  };

  const formDefaults = useMemo(() => mapExperienceToFormDto(editingItem), [editingItem]);

  const columns = useMemo(
    () => [
      {
        header: 'Title',
        accessorFn: (row) => resolveLocalizedText(row.title, lang),
        cell: ({ row }) => (
          <div>
            <p className="font-bold text-slate-900 dark:text-white">
              {resolveLocalizedText(row.original.title, lang)}
            </p>
            <p className="text-xs text-slate-500">
              {resolveLocalizedText(row.original.organization, lang)}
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
        accessorFn: (row) => resolveLocalizedText(row.period, lang),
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
    [lang, t.admin.common.actions, openEdit, handleDelete]
  );

  return (
    <ExperienceCrudView
      columns={columns}
      items={items}
      modalOpen={modalOpen}
      editingTitle={editingItem ? t.admin.experience.edit : t.admin.experience.add}
      formDefaults={formDefaults}
      isSaving={createExperience.isPending || updateExperience.isPending}
      onOpenCreate={openCreate}
      onCloseModal={() => setModalOpen(false)}
      onSubmitForm={handleSubmit}
      labels={t.admin.experience}
      commonLabels={t.admin.common}
    />
  );
}

export default ExperienceCrudPresenter;
