import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiLock, FiMail } from 'react-icons/fi';
import { useAuth } from '../contexts/AuthContext';

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  async function onSubmit(values) {
    try {
      setLoading(true);
      await login(values.email, values.password);
      toast.success('Logged in successfully');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="panel w-full max-w-md rounded-[2rem] p-8 shadow-glow">
        <div className="section-title text-3xl font-black">Admin login</div>
        <p className="mt-2 text-sm text-[var(--muted)]">Use your JWT-backed admin credentials to manage the portfolio.</p>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
          <Field label="Email" icon={<FiMail />} error={errors.email?.message} register={register('email')} placeholder="admin@portfolio.dev" />
          <Field label="Password" icon={<FiLock />} error={errors.password?.message} register={register('password')} type="password" placeholder="••••••••" />
          <button disabled={loading} className="inline-flex w-full items-center justify-center rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:opacity-60">
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
      </div>
    </div>
  );
}

function Field({ label, icon, error, register, type = 'text', placeholder }) {
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <div className="mt-2 flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--panel-strong)] px-4 py-3">
        <span className="text-[var(--muted)]">{icon}</span>
        <input type={type} placeholder={placeholder} className="w-full bg-transparent outline-none" {...register} />
      </div>
      {error ? <p className="mt-1 text-xs text-red-500">{error}</p> : null}
    </label>
  );
}