import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiHome, FiUser, FiFolder, FiZap, FiClock, FiMessageSquare, FiImage, FiSettings, FiLogOut, FiAward } from 'react-icons/fi';
import { useAuth } from '../contexts/AuthContext';

const navigation = [
  { to: '/dashboard', label: 'Dashboard', icon: FiHome },
  { to: '/profile', label: 'Profile', icon: FiUser },
  { to: '/projects', label: 'Projects', icon: FiFolder },
  { to: '/skills', label: 'Skills', icon: FiZap },
  { to: '/experience', label: 'Experience', icon: FiClock },
  { to: '/testimonials', label: 'Testimonials', icon: FiAward },
  { to: '/messages', label: 'Messages', icon: FiMessageSquare },
  { to: '/media', label: 'Media', icon: FiImage },
  { to: '/settings', label: 'Settings', icon: FiSettings },
];

export function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/admin/login');
  }

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[280px_1fr]">
      <aside className={`panel fixed inset-y-0 left-0 z-40 w-[280px] transform border-r border-[var(--border)] p-5 transition lg:static lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex items-center justify-between">
          <div>
            <div className="section-title text-2xl font-black">DevFolio</div>
            <div className="text-xs uppercase tracking-[0.24em] text-[var(--muted)]">Admin panel</div>
          </div>
          <button className="rounded-full border border-[var(--border)] p-2 lg:hidden" onClick={() => setMobileOpen(false)}><FiX /></button>
        </div>
        <nav className="mt-8 space-y-1">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${isActive ? 'bg-[var(--accent)] text-white shadow-glow' : 'text-[var(--muted)] hover:bg-black/5 dark:hover:bg-white/5'}`}
            >
              <item.icon />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="absolute bottom-5 left-5 right-5 rounded-3xl border border-[var(--border)] bg-[var(--panel-strong)] p-4">
          <div className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">Signed in as</div>
          <div className="mt-2 font-semibold">{user?.email || 'admin@portfolio.dev'}</div>
          <button onClick={handleLogout} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-red-500"><FiLogOut /> Logout</button>
        </div>
      </aside>
      <div className="min-h-screen lg:pl-0">
        <header className="panel sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[var(--border)] px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button className="rounded-full border border-[var(--border)] p-2 lg:hidden" onClick={() => setMobileOpen(true)}><FiMenu /></button>
            <div>
              <div className="text-sm font-semibold">Portfolio Admin</div>
              <div className="text-xs text-[var(--muted)]">Manage content, media, and settings</div>
            </div>
          </div>
          <div className="text-sm text-[var(--muted)]">Welcome back, {user?.email?.split('@')[0] || 'admin'}</div>
        </header>
        <main className="p-4 sm:p-6 xl:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}