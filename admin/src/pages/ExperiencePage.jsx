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
  role: z.string().min(2),
  company: z.string().min(2),
  company_url: z.string().optional(),
  start_date: z.string().min(4),
  end_date: z.string().optional(),
  current: z.boolean().default(false),
  description: z.string().min(10),
  type: z.enum(['work', 'education']),
  order_index: z.coerce.number().min(0),
});

async function loadExperience() {
  const response = await api.get('/experience');
  return response.data.experience;
}

export function ExperiencePage() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { data: experience = [] } = useQuery({ queryKey: ['experience'], queryFn: loadExperience });
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm({ resolver: zodResolver(schema), defaultValues: { type: 'work', current: false, order_index: 1 } });

  const grouped = useMemo(() => ({
    work: experience.filter((item) => item.type === 'work'),
    education: experience.filter((item) => item.type === 'education'),
  }), [experience]);

  const saveMutation = useMutation({
    mutationFn: async (values) => editing ? api.put(`/experience/${editing.id}`, values) : api.post('/experience', values),
    onSuccess: async () => {
      toast.success(editing ? 'Experience updated' : 'Experience created');
      setEditing(null);
      reset({ type: 'work', current: false, order_index: experience.length + 1 });
      await queryClient.invalidateQueries({ queryKey: ['experience'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/experience/${id}`),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['experience'] });
      const previous = queryClient.getQueryData(['experience']);
      queryClient.setQueryData(['experience'], (current = []) => current.filter((item) => item.id !== id));
      return { previous };
    },
    onError: (_error, _id, context) => {
      if (context?.previous) queryClient.setQueryData(['experience'], context.previous);
      toast.error('Could not delete entry');
    },
  });

  const reorderMutation = useMutation({
    mutationFn: (items) => api.put('/experience/reorder', { items }),
    onSuccess: () => toast.success('Timeline reordered'),
  });

  function handleEdit(item) {
    setEditing(item);
    setValue('role', item.role);
    setValue('company', item.company);
    setValue('company_url', item.company_url || '');
    setValue('start_date', item.start_date?.slice(0, 10));
    setValue('end_date', item.end_date ? item.end_date.slice(0, 10) : '');
    setValue('current', item.current);
    setValue('description', item.description);
    setValue('type', item.type);
    setValue('order_index', item.order_index);
  }

  function handleReorder(type, items) {
    reorderMutation.mutate(items.map((item, index) => ({ ...item, order_index: index + 1, type })));
  }

  return (
    <div className="space-y-6">
      <div className="panel rounded-[1.75rem] p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="section-title text-3xl font-black">Experience</h1>
            <p className="mt-2 text-sm text-[var(--muted)]">Manage work and education timeline entries.</p>
          </div>
          <button onClick={() => setEditing(null)} className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white"><FiPlus /> New entry</button>
        </div>

        <form onSubmit={handleSubmit((values) => saveMutation.mutate(values))} className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <Field label="Role" error={errors.role?.message} register={register('role')} />
          <Field label="Company" error={errors.company?.message} register={register('company')} />
          <Field label="Company URL" register={register('company_url')} />
          <Field label="Type" select error={errors.type?.message} register={register('type')} options={['work', 'education']} />
          <Field label="Start date" type="date" error={errors.start_date?.message} register={register('start_date')} />
          <Field label="End date" type="date" register={register('end_date')} />
          <Field label="Order" type="number" error={errors.order_index?.message} register={register('order_index')} />
          <label className="flex items-center gap-3 rounded-2xl border border-[var(--border)] px-4 py-3">
            <input type="checkbox" {...register('current')} /> Current role
          </label>
          <div className="xl:col-span-4"><Field label="Description" textarea error={errors.description?.message} register={register('description')} /></div>
          <button className="xl:col-span-4 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white">{editing ? 'Update entry' : 'Create entry'}</button>
        </form>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        {(['work', 'education']).map((type) => (
          <div key={type} className="panel rounded-[1.75rem] p-6">
            <h2 className="section-title text-2xl font-bold">{type === 'work' ? 'Work' : 'Education'}</h2>
            <div className="mt-4 space-y-3">
              <SortableList
                items={[...grouped[type]].sort((a, b) => (a.order_index || 0) - (b.order_index || 0))}
                onReorder={(reordered) => handleReorder(type, reordered)}
                renderItem={(item) => (
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--panel-strong)] p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="font-semibold">{item.role}</div>
                        <div className="text-sm text-[var(--muted)]">{item.company}</div>
                        <div className="mt-2 text-xs text-[var(--muted)]">{item.start_date?.slice(0, 10)} - {item.current ? 'Present' : item.end_date?.slice(0, 10) || 'Present'}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button type="button" onClick={() => handleEdit(item)} className="rounded-full border border-[var(--border)] p-2"><FiEdit2 /></button>
                        <button type="button" onClick={() => setDeleteTarget(item)} className="rounded-full border border-red-300 p-2 text-red-500"><FiTrash2 /></button>
                      </div>
                    </div>
                  </div>
                )}
              />
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog open={Boolean(deleteTarget)} title="Delete entry?" description={deleteTarget ? `Delete ${deleteTarget.role}?` : ''} onCancel={() => setDeleteTarget(null)} onConfirm={() => { deleteMutation.mutate(deleteTarget.id); setDeleteTarget(null); }} />
    </div>
  );
}

function Field({ label, register, error, type = 'text', textarea = false, select = false, options = [] }) {
  let input = null;

  if (textarea) {
    input = <textarea rows={5} className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--panel-strong)] px-4 py-3 outline-none" {...register} />;
  } else if (select) {
    input = (
      <select className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--panel-strong)] px-4 py-3 outline-none" {...register}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    );
  } else {
    input = <input type={type} className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--panel-strong)] px-4 py-3 outline-none" {...register} />;
  }

  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      {input}
      {error ? <p className="mt-1 text-xs text-red-500">{error}</p> : null}
    </label>
  );
}