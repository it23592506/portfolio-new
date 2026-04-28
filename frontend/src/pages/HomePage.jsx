import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Helmet } from 'react-helmet-async';
import { FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi';
import { sendContactMessage } from '../api/client';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useTheme } from '../context/ThemeContext';
import {
  Footer,
  Hero,
  MobileMenu,
  ProjectCard,
  SectionHeading,
  SkeletonBlock,
  SkillCard,
  ExperienceItem,
  TestimonialCard,
  Topbar,
} from '../components/Ui';

export function HomePage() {
  const { data, loading, error } = usePortfolioData();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const meta = useMemo(() => {
    const profile = data?.profile;
    const settings = data?.settings || {};
    return {
      title: settings.site_title || `${profile?.full_name || 'Ashan Karunaratne'} | Portfolio`,
      description: settings.site_description || profile?.bio || 'Portfolio and admin dashboard',
    };
  }, [data]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      toast.error('Please fill in every field.');
      return;
    }

    try {
      setSubmitting(true);
      await sendContactMessage(form);
      toast.success('Message sent successfully.');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (submitError) {
      toast.error(submitError?.response?.data?.message || 'Message submission failed.');
    } finally {
      setSubmitting(false);
    }
  }

  if (error) {
    return (
      <div className="section-shell flex min-h-screen items-center justify-center py-20">
        <div className="glass max-w-xl rounded-[1.75rem] p-8 text-center">
          <h1 className="section-title text-4xl font-black">Unable to load content</h1>
          <p className="mt-4 text-[var(--muted)]">{error}</p>
          <button onClick={() => window.location.reload()} className="mt-6 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white">
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="section-shell py-6">
        <div className="grid gap-6">
          <SkeletonBlock className="h-16" />
          <div className="grid gap-6 lg:grid-cols-2">
            <SkeletonBlock className="h-[460px]" />
            <SkeletonBlock className="h-[460px]" />
          </div>
          <SkeletonBlock className="h-72" />
          <SkeletonBlock className="h-72" />
        </div>
      </div>
    );
  }

  const profile = data.profile;
  const projects = data.projects || [];
  const skills = data.skills || [];
  const experience = data.experience || [];
  const testimonials = data.testimonials || [];
  const settings = data.settings || {};

  const skillGroups = skills.reduce((groups, skill) => {
    if (!groups[skill.category]) {
      groups[skill.category] = [];
    }
    groups[skill.category].push(skill);
    return groups;
  }, {});

  return (
    <>
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
      </Helmet>
      <Topbar onMenuClick={() => setMenuOpen(true)} onThemeToggle={toggleTheme} theme={theme} settings={settings} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} onThemeToggle={toggleTheme} theme={theme} />
      <main>
        <Hero profile={profile} settings={settings} />

        <section id="about" className="py-16 md:py-20">
          <div className="section-shell grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div className="glass rounded-[1.75rem] p-8">
              <SectionHeading eyebrow="About" title="A portfolio built like a product." />
              <p className="max-w-3xl text-base leading-8 text-[var(--muted)]">
                I build software that feels straightforward to use and dependable to maintain. The work spans frontend systems, backend APIs, database design, and the small details that make the interface feel deliberate.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  [profile?.email || 'ashan@portfolio.dev', 'Email', FiMail],
                  [profile?.location || 'Colombo, Sri Lanka', 'Location', FiMapPin],
                  [profile?.phone || '+94 77 123 4567', 'Phone', FiPhone],
                ].map(([value, label, Icon]) => (
                  <div key={label} className="rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-4">
                    <Icon className="text-[var(--accent)]" />
                    <div className="mt-4 text-xs uppercase tracking-[0.22em] text-[var(--muted)]">{label}</div>
                    <div className="mt-2 text-sm font-semibold">{value}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass rounded-[1.75rem] p-8">
              <SectionHeading eyebrow="Skills" title="Capabilities" />
              <div className="space-y-4">
                {skills.slice(0, 5).map((skill) => (
                  <SkillCard key={skill.id} skill={skill} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="py-16 md:py-20">
          <div className="section-shell">
            <SectionHeading eyebrow="Selected work" title="Projects that solve real problems." action={`${projects.length} featured builds`} />
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {projects.length ? projects.map((project) => <ProjectCard key={project.id} project={project} />) : <div className="glass rounded-2xl p-6 text-[var(--muted)]">No projects available yet.</div>}
            </div>
          </div>
        </section>

        <section id="skills" className="py-16 md:py-20">
          <div className="section-shell">
            <SectionHeading eyebrow="Skills" title="Grouped by category." />
            <div className="grid gap-6 lg:grid-cols-2">
              {Object.entries(skillGroups).map(([category, categorySkills]) => (
                <div key={category} className="glass rounded-[1.75rem] p-8">
                  <h3 className="section-title text-2xl font-bold">{category}</h3>
                  <div className="mt-5 space-y-4">
                    {categorySkills.map((skill) => <SkillCard key={skill.id} skill={skill} />)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="py-16 md:py-20">
          <div className="section-shell">
            <SectionHeading eyebrow="Experience" title="Career timeline." />
            <div className="space-y-5">
              {experience.length ? experience.map((item) => <ExperienceItem key={item.id} item={item} />) : <div className="glass rounded-2xl p-6 text-[var(--muted)]">No experience records available yet.</div>}
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-16 md:py-20">
          <div className="section-shell">
            <SectionHeading eyebrow="Testimonials" title="What people say." />
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {testimonials.filter((testimonial) => testimonial.visible).map((testimonial) => <TestimonialCard key={testimonial.id} testimonial={testimonial} />)}
            </div>
          </div>
        </section>

        <section id="contact" className="py-16 md:py-20">
          <div className="section-shell grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div className="glass rounded-[1.75rem] p-8">
              <SectionHeading eyebrow="Contact" title="Let’s build something solid." />
              <p className="max-w-xl text-base leading-8 text-[var(--muted)]">I’m open to freelance work, product engineering, and full-time opportunities. Send a message and I’ll reply with clear next steps.</p>
              <div className="mt-6 space-y-3 text-sm text-[var(--muted)]">
                <div className="flex items-center gap-3"><FiMail className="text-[var(--accent)]" /> {profile?.email || 'ashan@portfolio.dev'}</div>
                <div className="flex items-center gap-3"><FiMapPin className="text-[var(--accent)]" /> {profile?.location || 'Colombo, Sri Lanka'}</div>
              </div>
            </div>
            <form onSubmit={handleSubmit} className="glass rounded-[1.75rem] p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" value={form.name} onChange={(value) => setForm((current) => ({ ...current, name: value }))} placeholder="Your name" />
                <Field label="Email" value={form.email} onChange={(value) => setForm((current) => ({ ...current, email: value }))} placeholder="you@example.com" type="email" />
              </div>
              <div className="mt-4">
                <Field label="Subject" value={form.subject} onChange={(value) => setForm((current) => ({ ...current, subject: value }))} placeholder="Project inquiry" />
              </div>
              <div className="mt-4">
                <Field label="Message" value={form.message} onChange={(value) => setForm((current) => ({ ...current, message: value }))} placeholder="Tell me about your project" textarea />
              </div>
              <button disabled={submitting} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:opacity-60">
                <FiSend /> {submitting ? 'Sending...' : 'Send message'}
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer settings={settings} profile={profile} />
    </>
  );
}

function Field({ label, value, onChange, placeholder, type = 'text', textarea = false }) {
  const base = 'mt-2 w-full rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm outline-none transition focus:border-[var(--accent)]';

  return (
    <label className="block text-sm font-medium">
      <span className="text-[var(--muted)]">{label}</span>
      {textarea ? (
        <textarea rows={6} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className={base} />
      ) : (
        <input type={type} value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} className={base} />
      )}
    </label>
  );
}