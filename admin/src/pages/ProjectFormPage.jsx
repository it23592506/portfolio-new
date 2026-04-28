import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import api from '../api/client';

const schema = z.object({
  title: z.string().min(2, 'Title is required'),
  description: z.string().min(10, 'Description is required'),
  tech_stack_text: z.string().min(2, 'Add at least one technology'),
  github_url: z.string().url().optional().or(z.literal('')),
  live_url: z.string().url().optional().or(z.literal('')),
  featured: z.boolean().default(false),
  order_index: z.coerce.number().min(0).default(1),
});

async function loadProjects() {
  const response = await api.get('/projects');
  return response.data.projects;
}

export function ProjectFormPage({ mode }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const { data: projects = [] } = useQuery({ queryKey: ['projects'], queryFn: loadProjects });
  const project = projects.find((item) => String(item.id) === String(id));

  const editor = useEditor({
    extensions: [StarterKit, Placeholder.configure({ placeholder: 'Write the long project description...' })],
    content: '<p></p>',
  });

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      title: '',
      description: '',
      tech_stack_text: '',
      github_url: '',
      live_url: '',
      featured: false,
      order_index: 1,
    },
  });

  useEffect(() => {
    if (project) {
      reset({
        title: project.title,
        description: project.description,
        tech_stack_text: (project.tech_stack || []).join(', '),
        github_url: project.github_url || '',
        live_url: project.live_url || '',
        featured: Boolean(project.featured),
        order_index: project.order_index || 1,
      });
      editor?.commands.setContent(project.long_description || '<p></p>');
      setPreview(project.image_url || null);
    }
  }, [project, reset, editor]);

  const mutation = useMutation({
    mutationFn: async (payload) => {
      const body = {
        ...payload,
        tech_stack: payload.tech_stack_text.split(',').map((item) => item.trim()).filter(Boolean),
        long_description: editor?.getHTML() || '<p></p>',
        image_url: preview || undefined,
      };

      if (mode === 'create') {
        const response = await api.post('/projects', body);
        const created = response.data.project;
        if (file) {
          const formData = new FormData();
          formData.append('image', file);
          await api.post(`/projects/${created.id}/image`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
        }
        return created;
      }

      await api.put(`/projects/${id}`, body);
      if (file) {
        const formData = new FormData();
        formData.append('image', file);
        await api.post(`/projects/${id}/image`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      }
      return true;
    },
    onSuccess: async () => {
      toast.success(mode === 'create' ? 'Project created' : 'Project updated');
      await queryClient.invalidateQueries({ queryKey: ['projects'] });
      navigate('/projects');
    },
    onError: (error) => toast.error(error?.response?.data?.message || 'Unable to save project'),
  });

  function handleFileChange(event) {
    const selected = event.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  }

  return (
    <div className="panel rounded-[1.75rem] p-6">
      <h1 className="section-title text-3xl font-black">{mode === 'create' ? 'New project' : 'Edit project'}</h1>
      <form onSubmit={handleSubmit((values) => mutation.mutate(values))} className="mt-6 grid gap-5 lg:grid-cols-[1fr_0.7fr]">
        <div className="space-y-4">
          <Field label="Title" error={errors.title?.message} register={register('title')} />
          <Field label="Short description" error={errors.description?.message} textarea register={register('description')} />
          <Field label="Tech stack (comma separated)" error={errors.tech_stack_text?.message} register={register('tech_stack_text')} />
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="GitHub URL" register={register('github_url')} />
            <Field label="Live URL" register={register('live_url')} />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Order index" type="number" register={register('order_index')} />
            <label className="flex items-center gap-3 rounded-2xl border border-[var(--border)] px-4 py-3">
              <input type="checkbox" {...register('featured')} />
              <span>Featured on homepage</span>
            </label>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--panel-strong)] p-4">
            <div className="mb-3 text-sm font-medium">Long description</div>
            <EditorContent editor={editor} className="min-h-48 rounded-2xl border border-[var(--border)] bg-[var(--panel-strong)] p-4" />
          </div>
        </div>
        <div className="space-y-4">
          <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel-strong)] p-4">
            <img src={preview || 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1000&q=80'} alt="Project preview" className="h-60 w-full rounded-2xl object-cover" />
            <label className="mt-4 inline-flex cursor-pointer items-center justify-center rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold">
              <span>Choose image</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>
          </div>
          <button disabled={mutation.isPending} className="w-full rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">
            {mutation.isPending ? 'Saving...' : 'Save project'}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, register, error, textarea = false, type = 'text' }) {
  return (
    <label className="block">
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