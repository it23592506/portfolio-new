export function ConfirmDialog({ open, title, description, confirmLabel = 'Delete', onConfirm, onCancel }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm">
      <div className="panel-strong w-full max-w-md rounded-3xl p-6 shadow-glow">
        <h3 className="section-title text-2xl font-bold">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{description}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onCancel} className="rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold">Cancel</button>
          <button onClick={onConfirm} className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white">{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}