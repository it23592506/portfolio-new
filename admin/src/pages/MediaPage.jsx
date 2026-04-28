import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { FiTrash2, FiUpload } from 'react-icons/fi';
import api from '../api/client';
import { ConfirmDialog } from '../components/ConfirmDialog';

async function loadMedia() {
  const response = await api.get('/media');
  return response.data.media;
}

export function MediaPage() {
  const queryClient = useQueryClient();
  const [file, setFile] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { data: media = [] } = useQuery({ queryKey: ['media'], queryFn: loadMedia });

  const uploadMutation = useMutation({
    mutationFn: async (selectedFile) => {
      const formData = new FormData();
      formData.append('file', selectedFile);
      return api.post('/media', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    },
    onSuccess: async () => {
      toast.success('File uploaded');
      setFile(null);
      await queryClient.invalidateQueries({ queryKey: ['media'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/media/${id}`),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['media'] });
      const previous = queryClient.getQueryData(['media']);
      queryClient.setQueryData(['media'], (current = []) => current.filter((item) => item.id !== id));
      return { previous };
    },
    onError: (_error, _id, context) => {
      if (context?.previous) queryClient.setQueryData(['media'], context.previous);
      toast.error('Could not delete file');
    },
  });

  function handleUpload(event) {
    const selected = event.target.files?.[0];
    if (!selected) return;
    setFile(selected);
    uploadMutation.mutate(selected);
  }

  return (
    <div className="space-y-6">
      <div className="panel rounded-[1.75rem] p-6">
        <div className="flex items-center justify-between gap-4">
          <h1 className="section-title text-3xl font-black">Media library</h1>
          <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)]">{media.length} assets</span>
        </div>
        <p className="mt-2 text-sm text-[var(--muted)]">Upload image assets used across the portfolio and dashboard.</p>
        <label className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white">
          <FiUpload /> Upload file
          <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
        </label>
        {file ? <div className="mt-3 text-sm text-[var(--muted)]">Uploading {file.name}...</div> : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {media.map((item) => (
          <div key={item.id} className="panel rounded-[1.5rem] overflow-hidden">
            <img src={item.url} alt={item.original_name} className="h-48 w-full object-cover" />
            <div className="p-4">
              <div className="font-semibold">{item.original_name}</div>
              <div className="mt-1 text-xs text-[var(--muted)]">{Math.round(item.size / 1024)} KB</div>
              <button onClick={() => setDeleteTarget(item)} className="mt-4 inline-flex items-center gap-2 rounded-full border border-red-300 px-4 py-2 text-sm font-semibold text-red-500">
                <FiTrash2 /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog open={Boolean(deleteTarget)} title="Delete media file?" description={deleteTarget ? `Delete ${deleteTarget.original_name}?` : ''} onCancel={() => setDeleteTarget(null)} onConfirm={() => { deleteMutation.mutate(deleteTarget.id); setDeleteTarget(null); }} />
    </div>
  );
}