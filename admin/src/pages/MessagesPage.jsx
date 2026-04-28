import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { FiCheck, FiTrash2 } from 'react-icons/fi';
import api from '../api/client';
import { ConfirmDialog } from '../components/ConfirmDialog';

async function loadMessages() {
  const response = await api.get('/contact/messages');
  return response.data.messages;
}

export function MessagesPage() {
  const queryClient = useQueryClient();
  const [selected, setSelected] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const { data: messages = [] } = useQuery({ queryKey: ['messages'], queryFn: loadMessages });

  const markReadMutation = useMutation({
    mutationFn: ({ id, read }) => api.patch(`/contact/messages/${id}/read`, { read }),
    onMutate: async ({ id, read }) => {
      await queryClient.cancelQueries({ queryKey: ['messages'] });
      const previous = queryClient.getQueryData(['messages']);
      queryClient.setQueryData(['messages'], (current = []) => current.map((item) => (item.id === id ? { ...item, read } : item)));
      return { previous };
    },
    onError: (_error, _payload, context) => {
      if (context?.previous) queryClient.setQueryData(['messages'], context.previous);
      toast.error('Could not update message');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/contact/messages/${id}`),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['messages'] });
      const previous = queryClient.getQueryData(['messages']);
      queryClient.setQueryData(['messages'], (current = []) => current.filter((item) => item.id !== id));
      return { previous };
    },
    onError: (_error, _id, context) => {
      if (context?.previous) queryClient.setQueryData(['messages'], context.previous);
      toast.error('Could not delete message');
    },
  });

  const current = selected || messages[0];

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <div className="panel rounded-[1.75rem] p-6">
        <h1 className="section-title text-3xl font-black">Messages</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">Review incoming contact requests and mark messages as read.</p>
        <div className="mt-5 space-y-3">
          {messages.map((message) => (
            <button key={message.id} onClick={() => setSelected(message)} className={`w-full rounded-2xl border p-4 text-left transition ${current?.id === message.id ? 'border-[var(--accent)] bg-[var(--panel-strong)]' : 'border-[var(--border)] bg-[var(--panel-strong)]'}`}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="font-semibold">{message.subject}</div>
                  <div className="text-sm text-[var(--muted)]">{message.name} · {message.email}</div>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${message.read ? 'bg-emerald-500/15 text-emerald-500' : 'bg-amber-500/15 text-amber-500'}`}>{message.read ? 'Read' : 'Unread'}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="panel rounded-[1.75rem] p-6">
        {current ? (
          <>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="section-title text-2xl font-bold">{current.subject}</h2>
                <div className="mt-2 text-sm text-[var(--muted)]">From {current.name} · {current.email}</div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => markReadMutation.mutate({ id: current.id, read: !current.read })} className="rounded-full border border-[var(--border)] p-2">
                  <FiCheck />
                </button>
                <button onClick={() => setDeleteTarget(current)} className="rounded-full border border-red-300 p-2 text-red-500">
                  <FiTrash2 />
                </button>
              </div>
            </div>
            <div className="mt-6 rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel-strong)] p-5 text-sm leading-8 text-[var(--muted)]">
              {current.message}
            </div>
          </>
        ) : (
          <div className="text-sm text-[var(--muted)]">No messages available.</div>
        )}
      </div>

      <ConfirmDialog open={Boolean(deleteTarget)} title="Delete message?" description={deleteTarget ? `Delete message from ${deleteTarget.name}?` : ''} onCancel={() => setDeleteTarget(null)} onConfirm={() => { deleteMutation.mutate(deleteTarget.id); setDeleteTarget(null); }} />
    </div>
  );
}