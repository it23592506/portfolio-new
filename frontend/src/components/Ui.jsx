import { FiExternalLink, FiGithub, FiMenu, FiMoon, FiSun, FiSend, FiArrowUpRight, FiArrowRight } from 'react-icons/fi';
import { motion } from 'framer-motion';

export function Topbar({ onMenuClick, onThemeToggle, theme, settings }) {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] glass">
      <div className="section-shell flex h-16 items-center justify-between gap-4">
        <a href="#top" className="font-display text-lg font-extrabold tracking-tight">
          [AK]
        </a>
        <nav className="hidden items-center gap-6 text-sm text-[var(--muted)] md:flex">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onThemeToggle} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--text)] transition hover:-translate-y-0.5 md:hidden">
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
          <button type="button" onClick={onMenuClick} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--card)] text-[var(--text)] transition hover:-translate-y-0.5 md:hidden">
            <FiMenu />
          </button>
          <button type="button" onClick={onThemeToggle} className="hidden h-10 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 text-sm font-medium transition hover:-translate-y-0.5 md:inline-flex">
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          <a href="#contact" className="hidden h-10 items-center gap-2 rounded-full bg-[var(--accent)] px-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 md:inline-flex">
            {settings?.social_github ? 'Let\'s talk' : 'Contact'} <FiArrowRight />
          </a>
        </div>
      </div>
    </header>
  );
}

export function Hero({ profile, settings }) {
  return (
    <section id="top" className="relative overflow-hidden py-14 md:py-20">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-xs uppercase tracking-[0.24em] text-[var(--muted)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            {profile?.location || 'Remote / Colombo'}
          </div>
          <h1 className="section-title max-w-3xl text-5xl leading-[0.95] font-black tracking-tight sm:text-6xl lg:text-7xl">
            {profile?.title || 'Senior Full-Stack Engineer'}
            <span className="block bg-gradient-to-r from-[var(--accent)] via-[var(--accent-2)] to-[var(--accent-3)] bg-clip-text text-transparent">
              building modern product experiences.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
            {profile?.bio || 'I design and ship reliable web products that blend strong engineering with intentional UX, clean APIs, and a sharp eye for detail.'}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5">
              View projects <FiArrowUpRight />
            </a>
            <a href={profile?.resume_url || '#contact'} className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--card)] px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5">
              Download resume <FiGithub />
            </a>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ['3+', 'Years exp.'],
              ['12', 'Projects shipped'],
              ['8', 'Happy clients'],
              ['99%', 'Satisfaction'],
            ].map(([value, label]) => (
              <div key={label} className="glass rounded-2xl p-4">
                <div className="font-display text-2xl font-extrabold">{value}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.18em] text-[var(--muted)]">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.65 }} className="relative">
          <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-[var(--accent)]/20 via-transparent to-[var(--accent-2)]/20 blur-3xl" />
          <div className="glass grid-pattern rounded-[2rem] p-6 shadow-glow">
            <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--card)] p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-2xl font-black text-[var(--accent)] animate-float">
                  AK
                </div>
                <div>
                  <div className="font-display text-2xl font-bold">{profile?.full_name || 'Ashan Karunaratne'}</div>
                  <div className="mt-1 text-sm text-[var(--muted)]">{profile?.title || 'Senior Full-Stack Engineer'}</div>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                {[
                  'React / Node.js / PostgreSQL',
                  'TypeScript / Docker / AWS',
                  'Design systems and product UX',
                ].map((item) => (
                  <div key={item} className="flex items-center justify-between rounded-2xl border border-[var(--border)] px-4 py-3 text-sm">
                    <span>{item}</span>
                    <FiArrowUpRight className="text-[var(--accent)]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, action }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <div className="text-xs uppercase tracking-[0.28em] text-[var(--muted)]">{eyebrow}</div>
        <h2 className="section-title mt-2 text-3xl font-black tracking-tight sm:text-4xl">{title}</h2>
      </div>
      {action ? <div className="text-sm text-[var(--muted)]">{action}</div> : null}
    </div>
  );
}

export function SkeletonBlock({ className = '' }) {
  return <div className={`animate-pulse rounded-2xl bg-[var(--card)]/70 ${className}`} />;
}

export function ProjectCard({ project }) {
  return (
    <motion.article initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} className="glass overflow-hidden rounded-[1.5rem]">
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--bg)]">
        <img src={project.image_url || 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1200&q=80'} alt={project.title} className="h-full w-full object-cover transition duration-500 hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
        {project.featured ? <span className="absolute left-4 top-4 rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-white">Featured</span> : null}
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="section-title text-xl font-bold">{project.title}</h3>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{project.description}</p>
          </div>
          <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)]">{project.view_count || 0} views</span>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {(project.tech_stack || []).map((tech) => (
            <span key={tech} className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs text-[var(--muted)]">
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-6 flex items-center gap-3">
          {project.github_url ? (
            <a href={project.github_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold transition hover:-translate-y-0.5">
              <FiGithub /> GitHub
            </a>
          ) : null}
          {project.live_url ? (
            <a href={project.live_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5">
              Live demo <FiExternalLink />
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

export function SkillCard({ skill }) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="flex items-center justify-between gap-4 text-sm font-medium">
        <span>{skill.name}</span>
        <span className="text-[var(--muted)]">{skill.proficiency}%</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-black/5 dark:bg-white/10">
        <div className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] via-[var(--accent-2)] to-[var(--accent-3)]" style={{ width: `${skill.proficiency}%` }} />
      </div>
      <div className="mt-3 text-xs uppercase tracking-[0.22em] text-[var(--muted)]">{skill.category}</div>
    </div>
  );
}

export function ExperienceItem({ item }) {
  return (
    <div className="relative pl-8">
      <div className="absolute left-0 top-1 h-3 w-3 rounded-full bg-[var(--accent)]" />
      <div className="absolute left-[5px] top-4 h-full w-px bg-[var(--border)]" />
      <div className="glass rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="section-title text-xl font-bold">{item.role}</h3>
          <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)]">{item.current ? 'Current' : new Date(item.end_date || item.start_date).getFullYear()}</span>
        </div>
        <div className="mt-2 text-sm text-[var(--muted)]">
          {item.company}
          {item.company_url ? (
            <a href={item.company_url} target="_blank" rel="noreferrer" className="ml-2 text-[var(--accent)]">
              Visit
            </a>
          ) : null}
        </div>
        <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.description}</p>
      </div>
    </div>
  );
}

export function TestimonialCard({ testimonial }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} className="glass rounded-[1.5rem] p-6">
      <p className="text-sm leading-7 text-[var(--muted)]">“{testimonial.quote}”</p>
      <div className="mt-5 flex items-center gap-3">
        <img src={testimonial.avatar_url || 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'} alt={testimonial.name} className="h-12 w-12 rounded-full object-cover" />
        <div>
          <div className="font-semibold">{testimonial.name}</div>
          <div className="text-sm text-[var(--muted)]">{testimonial.role} · {testimonial.company}</div>
        </div>
      </div>
    </motion.div>
  );
}

export function Footer({ settings, profile }) {
  return (
    <footer className="border-t border-[var(--border)] py-10">
      <div className="section-shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="font-display text-lg font-bold">{profile?.full_name || 'Ashan Karunaratne'}</div>
          <p className="mt-2 text-sm text-[var(--muted)]">{settings?.site_description || 'A modern portfolio with a full admin dashboard and dynamic content.'}</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-[var(--muted)]">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
      </div>
    </footer>
  );
}

export function MobileMenu({ open, onClose, theme, onThemeToggle }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/55 p-4 backdrop-blur-sm md:hidden" onClick={onClose}>
      <div className="glass ml-auto max-w-sm rounded-[1.75rem] p-5" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center justify-between">
          <div className="font-display text-lg font-bold">Menu</div>
          <button onClick={onThemeToggle} className="rounded-full border border-[var(--border)] px-3 py-2 text-sm">{theme === 'dark' ? 'Light' : 'Dark'}</button>
        </div>
        <div className="mt-5 grid gap-3 text-sm font-medium">
          {['about', 'projects', 'skills', 'experience', 'contact'].map((item) => (
            <a key={item} href={`#${item}`} className="rounded-2xl border border-[var(--border)] px-4 py-3" onClick={onClose}>
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}