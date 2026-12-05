import { useCallback, useMemo, useState } from 'react';
import { Pencil, Star, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import {
  mapFormDtoToProjectPayload,
  mapProjectToFormDto,
  resolveLocalizedText,
  useAdminMutations,
  useProjects,
} from '../../core/index.js';
import { useDirection } from './useDirection.js';
import Badge from '../components/ui/Badge.jsx';
import ProjectsCrudView from '../components/dashboard/ProjectsCrudView.jsx';

const isObjectId = (id) => /^[a-f0-9]{24}$/i.test(String(id || ''));

export function ProjectsCrudPresenter() {
  const { lang, t } = useDirection();
  const { data: projects = [] } = useProjects();
  const { createProject, updateProject, deleteProject } = useAdminMutations();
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
        deleteProject.mutate(item._id);
      }
    },
    [deleteProject, t.admin.common.confirmDelete]
  );

  const handleSubmit = async (values) => {
    const payload = mapFormDtoToProjectPayload(values);
    if (editingItem?._id) {
      await updateProject.mutateAsync({ id: editingItem._id, payload });
    } else {
      await createProject.mutateAsync(payload);
    }
    setModalOpen(false);
  };

  const formDefaults = useMemo(() => mapProjectToFormDto(editingItem), [editingItem]);

  const columns = useMemo(
    () => [
      {
        header: 'Title',
        accessorFn: (row) => resolveLocalizedText(row.title, lang),
        cell: ({ row }) => (
          <div className="space-y-0.5">
            <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              {resolveLocalizedText(row.original.title, lang)}
              {row.original.featured && (
                <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
              )}
            </p>
            <p className="text-xs text-slate-500 line-clamp-1">
              {resolveLocalizedText(row.original.description, lang)}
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
    [lang, t.admin.common.actions, openEdit, handleDelete]
  );

  return (
    <ProjectsCrudView
      columns={columns}
      projects={projects}
      modalOpen={modalOpen}
      editingTitle={editingItem ? t.admin.projects.edit : t.admin.projects.add}
      formDefaults={formDefaults}
      isSaving={createProject.isPending || updateProject.isPending}
      onOpenCreate={openCreate}
      onCloseModal={() => setModalOpen(false)}
      onSubmitForm={handleSubmit}
      labels={t.admin.projects}
      commonLabels={t.admin.common}
    />
  );
}

export default ProjectsCrudPresenter;
