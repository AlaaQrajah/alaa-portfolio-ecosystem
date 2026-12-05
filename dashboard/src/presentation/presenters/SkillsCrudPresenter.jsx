import { useCallback, useMemo, useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useAdminMutations, useSkills } from '../../core/index.js';
import { useDirection } from './useDirection.js';
import Badge from '../components/ui/Badge.jsx';
import SkillsCrudView from '../components/dashboard/SkillsCrudView.jsx';

const isObjectId = (id) => /^[a-f0-9]{24}$/i.test(String(id || ''));

const emptySkillDefaults = {
  name: '',
  category: 'frontend',
  proficiency: 85,
  icon: 'Code2',
  order: 0,
};

export function SkillsCrudPresenter() {
  const { t } = useDirection();
  const { data: skills = [] } = useSkills();
  const { createSkill, updateSkill, deleteSkill } = useAdminMutations();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const openCreate = useCallback(() => {
    setEditingItem(null);
    setModalOpen(true);
  }, []);

  const openEdit = useCallback((item) => {
    if (!isObjectId(item?._id)) {
      toast.error('Fallback preview skill cannot be edited. Seed MongoDB from Overview first.');
      return;
    }
    setEditingItem(item);
    setModalOpen(true);
  }, []);

  const handleDelete = useCallback(
    (item) => {
      if (!isObjectId(item?._id)) {
        toast.error('Fallback preview skill cannot be deleted. Seed MongoDB from Overview first.');
        return;
      }
      if (window.confirm(t.admin.common.confirmDelete)) {
        deleteSkill.mutate(item._id);
      }
    },
    [deleteSkill, t.admin.common.confirmDelete]
  );

  const handleSubmit = async (values) => {
    if (editingItem?._id) {
      await updateSkill.mutateAsync({ id: editingItem._id, payload: values });
    } else {
      await createSkill.mutateAsync(values);
    }
    setModalOpen(false);
  };

  const formDefaults = useMemo(() => {
    if (!editingItem) return emptySkillDefaults;
    return {
      name: editingItem.name || '',
      category: editingItem.category || 'frontend',
      proficiency: editingItem.proficiency ?? 80,
      icon: editingItem.icon || 'Code2',
      order: editingItem.order ?? 0,
    };
  }, [editingItem]);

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
    [t.admin.skills.fields, t.admin.common.actions, openEdit, handleDelete]
  );

  return (
    <SkillsCrudView
      columns={columns}
      skills={skills}
      modalOpen={modalOpen}
      editingTitle={editingItem ? t.admin.skills.edit : t.admin.skills.add}
      formDefaults={formDefaults}
      isSaving={createSkill.isPending || updateSkill.isPending}
      onOpenCreate={openCreate}
      onCloseModal={() => setModalOpen(false)}
      onSubmitForm={handleSubmit}
      labels={t.admin.skills}
      commonLabels={t.admin.common}
    />
  );
}

export default SkillsCrudPresenter;
