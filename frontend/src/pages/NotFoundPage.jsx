import { Helmet } from 'react-helmet-async';

export function NotFoundPage() {
  return (
    <div className="section-shell flex min-h-screen items-center justify-center py-20 text-center">
      <Helmet>
        <title>404 | Page not found</title>
      </Helmet>
      <div className="glass max-w-lg rounded-[1.75rem] p-10">
        <div className="section-title text-6xl font-black text-[var(--accent)]">404</div>
        <h1 className="section-title mt-4 text-3xl font-black">Page not found</h1>
        <p className="mt-4 text-[var(--muted)]">The page you tried to open does not exist. Use the link below to return home.</p>
        <a href="/" className="mt-6 inline-flex rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white">
          Back home
        </a>
      </div>
    </div>
  );
}