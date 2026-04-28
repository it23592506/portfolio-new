import { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiEdit2, FiExternalLink, FiGithub, FiPlus, FiStar, FiTrash2 } from 'react-icons/fi';
import api from '../api/client';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { SortableList } from '../components/SortableList';

async function loadProjects() {
  const response = await api.get('/projects');
  return response.data.projects;
}

export function ProjectsPage() {
  const queryClient = useQueryClient();
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { data: projects = [], isLoading } = useQuery({ queryKey: ['projects'], queryFn: loadProjects });

  const reorderMutation = useMutation({
    mutationFn: (items) => api.put('/projects/reorder', { items }),
    onMutate: async (items) => {
      await queryClient.cancelQueries({ queryKey: ['projects'] });
      const previous = queryClient.getQueryData(['projects']);
      queryClient.setQueryData(['projects'], items);
      return { previous };
    },
    onError: (_error, _items, context) => {
      if (context?.previous) {
        queryClient.setQueryData(['projects'], context.previous);
      }
      toast.error('Could not reorder projects');
    },
    onSuccess: () => toast.success('Projects reordered'),
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, featured }) => api.put(`/projects/${id}`, { featured }),
    onMutate: async ({ id, featured }) => {
      await queryClient.cancelQueries({ queryKey: ['projects'] });
      const previous = queryClient.getQueryData(['projects']);
      queryClient.setQueryData(['projects'], (current = []) => current.map((project) => (project.id === id ? { ...project, featured } : project)));
      return { previous };
    },
    onError: (_error, _payload, context) => {
      if (context?.previous) queryClient.setQueryData(['projects'], context.previous);
      toast.error('Could not update featured state');
    },
    onSuccess: () => toast.success('Project updated'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/projects/${id}`),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['projects'] });
      const previous = queryClient.getQueryData(['projects']);
      queryClient.setQueryData(['projects'], (current = []) => current.filter((project) => project.id !== id));
      return { previous };
    },
    onError: (_error, _id, context) => {
      if (context?.previous) queryClient.setQueryData(['projects'], context.previous);
      toast.error('Project deletion failed');
    },
    onSuccess: () => toast.success('Project deleted'),
  });

  const sorted = useMemo(() => [...projects].sort((a, b) => (a.order_index || 0) - (b.order_index || 0)), [projects]);

  function handleReorder(items) {
    reorderMutation.mutate(items);
  }

  function confirmDelete() {
    deleteMutation.mutate(deleteTarget.id);
    setDeleteTarget(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="section-title text-3xl font-black">Projects</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">Add, edit, reorder, and feature project case studies.</p>
        </div>
        <Link to="/projects/new" className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white">
          <FiPlus /> New project
        </Link>
      </div>

      {isLoading ? <div className="panel rounded-[1.75rem] p-6 text-sm text-[var(--muted)]">Loading projects...</div> : null}

      <SortableList
        items={sorted}
        onReorder={handleReorder}
        renderItem={(project) => (
          <div className="panel rounded-[1.5rem] p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
              <img src={project.image_url || 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=400&q=80'} alt={project.title} className="h-24 w-36 rounded-2xl object-cover" />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="section-title text-2xl font-bold">{project.title}</h3>
                  {project.featured ? <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-500"><FiStar /> Featured</span> : null}
                </div>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--muted)]">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-[var(--muted)]">
                  {(project.tech_stack || []).map((tech) => <span key={tech} className="rounded-full border border-[var(--border)] px-3 py-1">{tech}</span>)}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => toggleMutation.mutate({ id: project.id, featured: !project.featured })} className="rounded-full border border-[var(--border)] px-3 py-2 text-sm font-semibold">
                  Toggle featured
                </button>
                <Link to={`/projects/${project.id}/edit`} className="rounded-full border border-[var(--border)] px-3 py-2 text-sm font-semibold">
                  <FiEdit2 />
                </Link>
                {project.github_url ? <a href={project.github_url} target="_blank" rel="noreferrer" className="rounded-full border border-[var(--border)] px-3 py-2 text-sm font-semibold"><FiGithub /></a> : null}
                {project.live_url ? <a href={project.live_url} target="_blank" rel="noreferrer" className="rounded-full border border-[var(--border)] px-3 py-2 text-sm font-semibold"><FiExternalLink /></a> : null}
                <button onClick={() => setDeleteTarget(project)} className="rounded-full border border-red-300 px-3 py-2 text-sm font-semibold text-red-500">
                  <FiTrash2 />
                </button>
              </div>
            </div>
          </div>
        )}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete project?"
        description={deleteTarget ? `This will permanently delete ${deleteTarget.title}.` : ''}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        confirmLabel="Delete"
      />
    </div>
  );
}