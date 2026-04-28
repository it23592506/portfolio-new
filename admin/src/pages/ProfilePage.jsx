import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import api from '../api/client';

const schema = z.object({
  full_name: z.string().min(2),
  title: z.string().min(2),
  bio: z.string().min(10),
  location: z.string().optional(),
  email: z.string().email(),
  phone: z.string().optional(),
  resume_url: z.string().optional(),
});

async function loadProfile() {
  const response = await api.get('/profile');
  return response.data.profile;
}

export function ProfilePage() {
  const queryClient = useQueryClient();
  const [preview, setPreview] = useState(null);
  const { data: profile, isLoading } = useQuery({ queryKey: ['profile'], queryFn: loadProfile });

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      full_name: '',
      title: '',
      bio: '',
      location: '',
      email: '',
      phone: '',
      resume_url: '',
    },
  });

  useEffect(() => {
    if (profile) {
      reset(profile);
    }
  }, [profile, reset]);

  const saveMutation = useMutation({
    mutationFn: (payload) => api.put('/profile', payload),
    onSuccess: async () => {
      toast.success('Profile updated');
      await queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });

  const photoMutation = useMutation({
    mutationFn: async (file) => {
      const formData = new FormData();
      formData.append('photo', file);
      return api.post('/profile/photo', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    },
    onSuccess: async () => {
      toast.success('Photo uploaded');
      await queryClient.invalidateQueries({ queryKey: ['profile'] });
    },
  });

  function handlePhotoChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    photoMutation.mutate(file);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="panel rounded-[1.75rem] p-6">
        <h1 className="section-title text-3xl font-black">Profile</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">Edit the public portfolio identity and contact details.</p>
        <form onSubmit={handleSubmit((values) => saveMutation.mutate(values))} className="mt-6 space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Full name" error={errors.full_name?.message} register={register('full_name')} />
            <Field label="Title" error={errors.title?.message} register={register('title')} />
          </div>
          <Field label="Bio" textarea error={errors.bio?.message} register={register('bio')} />
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Location" register={register('location')} />
            <Field label="Email" register={register('email')} />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Phone" register={register('phone')} />
            <Field label="Resume URL" register={register('resume_url')} />
          </div>
          <button disabled={saveMutation.isPending} className="rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">
            {saveMutation.isPending ? 'Saving...' : 'Save profile'}
          </button>
        </form>
      </div>

      <div className="panel rounded-[1.75rem] p-6">
        <h2 className="section-title text-2xl font-bold">Photo & resume</h2>
        <div className="mt-6 flex flex-col items-center gap-4">
          <img src={preview || profile?.photo_url || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80'} alt="Profile preview" className="h-56 w-full rounded-[1.5rem] object-cover" />
          <label className="inline-flex cursor-pointer items-center justify-center rounded-full border border-[var(--border)] px-5 py-3 text-sm font-semibold">
            Upload photo
            <input type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
          </label>
          {isLoading ? <p className="text-sm text-[var(--muted)]">Loading profile...</p> : null}
        </div>
      </div>
    </div>
  );
}

function Field({ label, register, error, textarea = false }) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      {textarea ? (
        <textarea rows={5} className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--panel-strong)] px-4 py-3 outline-none" {...register} />
      ) : (
        <input className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--panel-strong)] px-4 py-3 outline-none" {...register} />
      )}
      {error ? <p className="mt-1 text-xs text-red-500">{error}</p> : null}
    </label>
  );
}