import { ArrowUpRight, FileText, Mail, Printer } from 'lucide-react';
import { ACHIEVEMENTS, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

export default function RecruiterView() {
  return (
    <article className="container-page max-w-3xl py-10">
      <div className="surface-card print-only-clean p-6 sm:p-10">
        {/* Header */}
        <header
          className="flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-start sm:justify-between"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div>
            <h1
              className="text-3xl font-bold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              {PROFILE.name}
            </h1>
            <p
              className="mt-1 text-base font-semibold"
              style={{ color: 'var(--accent-text)' }}
            >
              {PROFILE.role} &middot; {PROFILE.availability}
            </p>
            <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {PROFILE.degree} &middot; {PROFILE.college} (Class of {PROFILE.graduationYear})
            </p>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
              {PROFILE.location}
            </p>
          </div>

          <div className="no-print flex shrink-0 flex-wrap gap-2">
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeDownloadName}
              className="btn-primary min-h-11 !py-2 !px-3.5 !text-xs md:min-h-0"
            >
              <FileText size={14} />
              Resume PDF
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-secondary min-h-11 !py-2 !px-3.5 !text-xs md:min-h-0"
            >
              <Printer size={14} />
              Print
            </button>
          </div>
        </header>

        {/* Contact links */}
        <div
          className="flex flex-wrap gap-x-5 gap-y-2 border-b py-4 text-sm"
          style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
        >
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex min-h-11 items-center gap-1.5 md:min-h-0"
            style={{ color: 'var(--text-primary)' }}
          >
            <Mail size={14} />
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 md:min-h-0"
            style={{ color: 'var(--accent-text)' }}
          >
            <GithubIcon size={14} />
            github.com/inish2007
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 md:min-h-0"
            style={{ color: 'var(--accent-text)' }}
          >
            <LinkedinIcon size={14} />
            linkedin.com/in/k-inish-kumar
          </a>
        </div>

        {/* Projects */}
        <section className="border-b py-6" style={{ borderColor: 'var(--border-subtle)' }}>
          <h2
            className="font-mono-code mb-4 text-xs font-semibold uppercase tracking-wider"
            style={{ color: 'var(--accent-text)' }}
          >
            Featured Projects
          </h2>
          <div className="space-y-4">
            {PROJECTS.map((project) => (
              <div key={project.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-3 text-xs font-medium">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-0.5 md:min-h-0"
                        style={{ color: 'var(--accent-text)' }}
                      >
                        Live Demo <ArrowUpRight size={12} />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-0.5 md:min-h-0"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      GitHub <ArrowUpRight size={12} />
                    </a>
                  </div>
                </div>
                <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {project.problem}
                </p>
                <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                  <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                    Role:
                  </span>{' '}
                  {project.role} &middot;{' '}
                  <span className="font-mono-code">{project.tech.join(', ')}</span>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section className="border-b py-6" style={{ borderColor: 'var(--border-subtle)' }}>
          <h2
            className="font-mono-code mb-4 text-xs font-semibold uppercase tracking-wider"
            style={{ color: 'var(--accent-text)' }}
          >
            Skills
          </h2>
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category}>
                <dt className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {group.category}
                </dt>
                <dd className="mt-0.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {group.items.join(' · ')}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Achievements & Credentials */}
        <section className="pt-6">
          <h2
            className="font-mono-code mb-4 text-xs font-semibold uppercase tracking-wider"
            style={{ color: 'var(--accent-text)' }}
          >
            Achievements &amp; Credentials
          </h2>
          <ul className="space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
            {ACHIEVEMENTS.map((item) => (
              <li key={item.id}>
                <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {item.title}:
                </span>{' '}
                {item.summary}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
