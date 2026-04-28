import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { FiEdit2, FiPlus, FiTrash2 } from 'react-icons/fi';
import api from '../api/client';
import { ConfirmDialog } from '../components/ConfirmDialog';

const schema = z.object({
  name: z.string().min(2),
  role: z.string().min(2),
  company: z.string().min(2),
  avatar_url: z.string().optional(),
  quote: z.string().min(10),
  visible: z.boolean().default(true),
  order_index: z.coerce.number().min(0),
});

async function loadTestimonials() {
  const response = await api.get('/testimonials');
  return response.data.testimonials;
}

export function TestimonialsPage() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { data: testimonials = [] } = useQuery({ queryKey: ['testimonials'], queryFn: loadTestimonials });
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm({ resolver: zodResolver(schema), defaultValues: { visible: true, order_index: 1 } });

  const saveMutation = useMutation({
    mutationFn: async (values) => editing ? api.put(`/testimonials/${editing.id}`, values) : api.post('/testimonials', values),
    onSuccess: async () => {
      toast.success(editing ? 'Testimonial updated' : 'Testimonial created');
      setEditing(null);
      reset({ visible: true, order_index: testimonials.length + 1 });
      await queryClient.invalidateQueries({ queryKey: ['testimonials'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/testimonials/${id}`),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['testimonials'] });
      const previous = queryClient.getQueryData(['testimonials']);
      queryClient.setQueryData(['testimonials'], (current = []) => current.filter((item) => item.id !== id));
      return { previous };
    },
    onError: (_error, _id, context) => {
      if (context?.previous) queryClient.setQueryData(['testimonials'], context.previous);
      toast.error('Could not delete testimonial');
    },
  });

  function handleEdit(item) {
    setEditing(item);
    setValue('name', item.name);
    setValue('role', item.role);
    setValue('company', item.company);
    setValue('avatar_url', item.avatar_url || '');
    setValue('quote', item.quote);
    setValue('visible', item.visible);
    setValue('order_index', item.order_index);
  }

  return (
    <div className="space-y-6">
      <div className="panel rounded-[1.75rem] p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="section-title text-3xl font-black">Testimonials</h1>
            <p className="mt-2 text-sm text-[var(--muted)]">Manage social proof and toggle public visibility.</p>
          </div>
          <button onClick={() => setEditing(null)} className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white"><FiPlus /> New testimonial</button>
        </div>

        <form onSubmit={handleSubmit((values) => saveMutation.mutate(values))} className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <Field label="Name" error={errors.name?.message} register={register('name')} />
          <Field label="Role" error={errors.role?.message} register={register('role')} />
          <Field label="Company" error={errors.company?.message} register={register('company')} />
          <Field label="Avatar URL" register={register('avatar_url')} />
          <Field label="Quote" textarea error={errors.quote?.message} register={register('quote')} className="md:col-span-2 xl:col-span-4" />
          <Field label="Order" type="number" error={errors.order_index?.message} register={register('order_index')} />
          <label className="flex items-center gap-3 rounded-2xl border border-[var(--border)] px-4 py-3">
            <input type="checkbox" {...register('visible')} /> Visible
          </label>
          <button className="xl:col-span-4 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white">{editing ? 'Update testimonial' : 'Create testimonial'}</button>
        </form>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {testimonials.map((item) => (
          <div key={item.id} className="panel rounded-[1.5rem] p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <img src={item.avatar_url || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'} alt={item.name} className="h-14 w-14 rounded-full object-cover" />
                <div>
                  <div className="font-semibold">{item.name}</div>
                  <div className="text-sm text-[var(--muted)]">{item.role} · {item.company}</div>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.quote}</p>
                  <div className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${item.visible ? 'bg-emerald-500/15 text-emerald-500' : 'bg-slate-400/15 text-[var(--muted)]'}`}>{item.visible ? 'Visible' : 'Hidden'}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => handleEdit(item)} className="rounded-full border border-[var(--border)] p-2"><FiEdit2 /></button>
                <button type="button" onClick={() => setDeleteTarget(item)} className="rounded-full border border-red-300 p-2 text-red-500"><FiTrash2 /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog open={Boolean(deleteTarget)} title="Delete testimonial?" description={deleteTarget ? `Delete testimonial from ${deleteTarget.name}?` : ''} onCancel={() => setDeleteTarget(null)} onConfirm={() => { deleteMutation.mutate(deleteTarget.id); setDeleteTarget(null); }} />
    </div>
  );
}

function Field({ label, register, error, textarea = false, type = 'text', className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-medium">{label}</span>
      {textarea ? (
        <textarea rows={5} className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--panel-strong)] px-4 py-3 outline-none" {...register} />
      ) : (
        <input type={type} className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--panel-strong)] px-4 py-3 outline-none" {...register} />
      )}
      {error ? <p className="mt-1 text-xs text-red-500">{error}</p> : null}
    </label>
  );
}