import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import api from '../api/client';

async function loadSettings() {
  const response = await api.get('/settings');
  return response.data.settings;
}

export function SettingsPage() {
  const queryClient = useQueryClient();
  const { data: settings } = useQuery({ queryKey: ['settings'], queryFn: loadSettings });
  const { register, handleSubmit, reset } = useForm({ defaultValues: {} });

  useEffect(() => {
    if (settings) reset(settings);
  }, [settings, reset]);

  const mutation = useMutation({
    mutationFn: (payload) => api.put('/settings', payload),
    onSuccess: async () => {
      toast.success('Settings saved');
      await queryClient.invalidateQueries({ queryKey: ['settings'] });
    },
  });

  return (
    <div className="panel rounded-[1.75rem] p-6">
      <h1 className="section-title text-3xl font-black">Settings</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">Update site metadata, social links, and theme settings.</p>
      <form onSubmit={handleSubmit((values) => mutation.mutate(values))} className="mt-6 grid gap-4 md:grid-cols-2">
        {['site_title', 'site_tagline', 'site_description', 'theme_color', 'client_url', 'social_github', 'social_linkedin', 'social_twitter'].map((key) => (
          <label key={key} className="block">
            <span className="text-sm font-medium capitalize">{key.replaceAll('_', ' ')}</span>
            <input className="mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--panel-strong)] px-4 py-3 outline-none" {...register(key)} />
          </label>
        ))}
        <button disabled={mutation.isPending} className="md:col-span-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">
          {mutation.isPending ? 'Saving...' : 'Save settings'}
        </button>
      </form>
    </div>
  );
}