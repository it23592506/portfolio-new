import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="panel max-w-md rounded-[2rem] p-8 text-center shadow-glow">
        <div className="section-title text-6xl font-black text-[var(--accent)]">404</div>
        <h1 className="section-title mt-4 text-3xl font-black">Admin page not found</h1>
        <p className="mt-3 text-sm text-[var(--muted)]">This route does not exist inside the admin area.</p>
        <Link to="/dashboard" className="mt-6 inline-flex rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white">
          Go to dashboard
        </Link>
      </div>
    </div>
  );
}