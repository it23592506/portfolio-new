import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { FiEdit2, FiPlus, FiTrash2 } from 'react-icons/fi';
import api from '../api/client';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { SortableList } from '../components/SortableList';

const schema = z.object({
  name: z.string().min(2),
  category: z.string().min(2),
  icon: z.string().min(2),
  proficiency: z.coerce.number().min(1).max(100),
  order_index: z.coerce.number().min(0),
});

async function loadSkills() {
  const response = await api.get('/skills');
  return response.data.skills;
}

export function SkillsPage() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { data: skills = [] } = useQuery({ queryKey: ['skills'], queryFn: loadSkills });
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm({ resolver: zodResolver(schema), defaultValues: { proficiency: 80, order_index: 1 } });

  const grouped = useMemo(() => {
    return skills.reduce((accumulator, skill) => {
      if (!accumulator[skill.category]) accumulator[skill.category] = [];
      accumulator[skill.category].push(skill);
      return accumulator;
    }, {});
  }, [skills]);

  const saveMutation = useMutation({
    mutationFn: async (values) => {
      if (editing) {
        return api.put(`/skills/${editing.id}`, values);
      }
      return api.post('/skills', values);
    },
    onSuccess: async () => {
      toast.success(editing ? 'Skill updated' : 'Skill created');
      setEditing(null);
      reset({ proficiency: 80, order_index: skills.length + 1, name: '', category: '', icon: '' });
      await queryClient.invalidateQueries({ queryKey: ['skills'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/skills/${id}`),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['skills'] });
      const previous = queryClient.getQueryData(['skills']);
      queryClient.setQueryData(['skills'], (current = []) => current.filter((skill) => skill.id !== id));
      return { previous };
    },
    onError: (_error, _id, context) => {
      if (context?.previous) queryClient.setQueryData(['skills'], context.previous);
      toast.error('Could not delete skill');
    },
  });

  const reorderMutation = useMutation({
    mutationFn: (items) => api.put('/skills/reorder', { items }),
    onSuccess: () => toast.success('Skills reordered'),
  });

  function handleEdit(skill) {
    setEditing(skill);
    setValue('name', skill.name);
    setValue('category', skill.category);
    setValue('icon', skill.icon);
    setValue('proficiency', skill.proficiency);
    setValue('order_index', skill.order_index);
  }

  function handleSave(values) {
    saveMutation.mutate(values);
  }

  function handleReorder(category, items) {
    const ordered = items.map((item, index) => ({ ...item, order_index: index + 1, category }));
    reorderMutation.mutate(ordered);
  }

  return (
    <div className="space-y-6">
      <div className="panel rounded-[1.75rem] p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="section-title text-3xl font-black">Skills</h1>
            <p className="mt-2 text-sm text-[var(--muted)]">Group skills by category, reorder them, and update proficiency bars.</p>
          </div>
          <button onClick={() => setEditing(null)} className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white">
            <FiPlus /> New skill
          </button>
        </div>

        <form onSubmit={handleSubmit(handleSave)} className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <Field label="Name" error={errors.name?.message} register={register('name')} />
          <Field label="Category" error={errors.category?.message} register={register('category')} />
          <Field label="Icon" error={errors.icon?.message} register={register('icon')} />
          <Field label="Proficiency" type="number" error={errors.proficiency?.message} register={register('proficiency')} />
          <Field label="Order" type="number" error={errors.order_index?.message} register={register('order_index')} />
          <button className="xl:col-span-5 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white">{editing ? 'Update skill' : 'Create skill'}</button>
        </form>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        {Object.entries(grouped).map(([category, items]) => (
          <div key={category} className="panel rounded-[1.75rem] p-6">
            <h2 className="section-title text-2xl font-bold">{category}</h2>
            <div className="mt-4 space-y-3">
              <SortableList
                items={[...items].sort((a, b) => (a.order_index || 0) - (b.order_index || 0))}
                onReorder={(reordered) => handleReorder(category, reordered)}
                renderItem={(skill) => (
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--panel-strong)] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="font-semibold">{skill.name}</div>
                        <div className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">{skill.icon}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => handleEdit(skill)} type="button" className="rounded-full border border-[var(--border)] p-2"><FiEdit2 /></button>
                        <button onClick={() => setDeleteTarget(skill)} type="button" className="rounded-full border border-red-300 p-2 text-red-500"><FiTrash2 /></button>
                      </div>
                    </div>
                    <div className="mt-4 h-2 rounded-full bg-black/5 dark:bg-white/10">
                      <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: `${skill.proficiency}%` }} />
                    </div>
                    <div className="mt-2 text-xs text-[var(--muted)]">{skill.proficiency}%</div>
                  </div>
                )}
              />
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog open={Boolean(deleteTarget)} title="Delete skill?" description={deleteTarget ? `Delete ${deleteTarget.name}?` : ''} onCancel={() => setDeleteTarget(null)} onConfirm={() => { deleteMutation.mutate(deleteTarget.id); setDeleteTarget(null); }} />
    </div>
  );
}

function Field({ label, register, error, type = 'text' }) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <input type={type} className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--panel-strong)] px-4 py-3 outline-none" {...register} />
      {error ? <p className="mt-1 text-xs text-red-500">{error}</p> : null}
    </label>
  );
}