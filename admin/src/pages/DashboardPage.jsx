import { useQuery } from '@tanstack/react-query';
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import api from '../api/client';

async function loadDashboard() {
  const response = await api.get('/dashboard');
  return response.data;
}

export function DashboardPage() {
  const { data, isLoading } = useQuery({ queryKey: ['dashboard'], queryFn: loadDashboard });
  const stats = data?.stats || {};

  return (
    <div className="space-y-6">
      <div>
        <h1 className="section-title text-4xl font-black">Dashboard</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">Overview of content, activity, and site performance.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {[
          ['Projects', stats.projectCount],
          ['Skills', stats.skillCount],
          ['Messages', stats.messageCount],
          ['Testimonials', stats.testimonialCount],
          ['Project views', stats.projectViews],
        ].map(([label, value]) => (
          <div key={label} className="panel rounded-[1.5rem] p-5 shadow-glow">
            <div className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">{label}</div>
            <div className="mt-3 text-4xl font-black">{isLoading ? '...' : value ?? 0}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="panel rounded-[1.75rem] p-6">
          <h2 className="section-title text-2xl font-bold">Messages over time</h2>
          <ChartShell>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data?.messages || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="label" hide />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="value" stroke="var(--accent)" strokeWidth={3} dot={false} name="Messages" />
              </LineChart>
            </ResponsiveContainer>
          </ChartShell>
        </div>
        <div className="panel rounded-[1.75rem] p-6">
          <h2 className="section-title text-2xl font-bold">Project views</h2>
          <ChartShell>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.views || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="label" hide />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" fill="var(--accent)" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartShell>
        </div>
      </div>
    </div>
  );
}

function ChartShell({ children }) {
  return <div className="mt-5 h-80 rounded-[1.5rem] border border-[var(--border)] bg-[var(--panel-strong)] p-3">{children}</div>;
}