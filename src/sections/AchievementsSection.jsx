import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  FileBadge,
  Presentation,
  Trophy,
  X,
} from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATES } from '../data/portfolio';

const ICONS = {
  trophy: Trophy,
  presentation: Presentation,
  award: Award,
  briefcase: Briefcase,
};

function CertificateModal({ cert, onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
    >
      <div
        className="surface-card max-h-[90svh] w-full max-w-2xl overflow-y-auto p-6 sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p
              className="font-mono-code text-xs font-medium"
              style={{ color: 'var(--accent-text)' }}
            >
              {cert.issuer} &middot; {cert.year}
            </p>
            <h3
              id="certificate-modal-title"
              className="mt-1 text-xl font-bold"
              style={{ color: 'var(--text-primary)' }}
            >
              {cert.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate details"
            className="rounded-lg p-1.5"
            style={{ color: 'var(--text-secondary)' }}
          >
            <X size={20} />
          </button>
        </div>

        {cert.image && (
          <div
            className="mt-5 flex justify-center overflow-hidden rounded-xl border bg-slate-950/40 p-2"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <img
              src={cert.image}
              alt={`${cert.title} issued by ${cert.issuer}`}
              className={
                cert.isBadge
                  ? 'max-h-64 w-auto rounded-lg object-contain'
                  : 'max-h-[65svh] w-full rounded-lg object-contain'
              }
            />
          </div>
        )}

        <p
          className="mt-4 text-sm leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {cert.description}
        </p>

        {cert.verifyUrl && (
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Verify on Credly
              <ArrowUpRight size={15} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AchievementsSection() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <section
      id="achievements"
      className="section-block border-b"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="container-page">
        <div className="mb-10 max-w-2xl">
          <p
            className="font-mono-code text-xs font-medium uppercase tracking-wider"
            style={{ color: 'var(--accent-text)' }}
          >
            Achievements
          </p>
          <h2
            className="mt-2 text-3xl font-bold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Milestones &amp; Certificates
          </h2>
          <p className="mt-2.5 text-base" style={{ color: 'var(--text-secondary)' }}>
            Hackathons, project expos, certifications, and client web work.
          </p>
        </div>

        {/* 4-Card Overview Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((item) => {
            const Icon = ICONS[item.icon] || Award;
            const isExternal = item.link?.startsWith('http');
            return (
              <div
                key={item.id}
                className="surface-card surface-card-interactive flex flex-col p-6"
              >
                <div
                  className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    borderColor: 'var(--accent-border)',
                    color: 'var(--accent-text)',
                  }}
                >
                  <Icon size={18} />
                </div>

                <h3
                  className="text-base font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.title}
                </h3>

                <p
                  className="mt-1.5 flex-1 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {item.summary}
                </p>

                <div
                  className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3.5 text-xs"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <span
                    className="font-mono-code font-medium"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item.meta}
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    {item.link && item.linkLabel && (
                      <a
                        href={item.link}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center gap-0.5 font-medium whitespace-nowrap"
                        style={{ color: 'var(--accent-text)' }}
                      >
                        {item.linkLabel}
                        {isExternal && <ArrowUpRight size={13} />}
                      </a>
                    )}
                    {item.secondaryLink && item.secondaryLinkLabel && (
                      <a
                        href={item.secondaryLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 font-medium whitespace-nowrap"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {item.secondaryLinkLabel}
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Certificate Album */}
        <div id="certificate-album" className="mt-12 scroll-mt-20">
          <div className="mb-5 flex items-center gap-2">
            <FileBadge size={18} style={{ color: 'var(--accent-text)' }} />
            <h3
              className="text-lg font-semibold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Certificate Album
            </h3>
            <span
              className="font-mono-code ml-1 rounded-full border px-2 py-0.5 text-xs"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--text-secondary)',
              }}
            >
              {CERTIFICATES.length}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATES.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setActiveCert(cert)}
                className="surface-card surface-card-interactive group flex h-full w-full flex-col overflow-hidden text-left"
              >
                <div
                  className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b p-3"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-subtle)',
                  }}
                >
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate`}
                    loading="lazy"
                    decoding="async"
                    className={
                      cert.isBadge
                        ? 'h-full max-h-36 w-auto rounded-lg object-contain'
                        : 'h-full w-full rounded-md object-cover transition-transform duration-200 group-hover:scale-[1.02]'
                    }
                  />
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="font-mono-code text-[11px] font-medium"
                      style={{ color: 'var(--accent-text)' }}
                    >
                      {cert.category}
                    </span>
                    <span
                      className="font-mono-code text-[11px]"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {cert.year}
                    </span>
                  </div>
                  <p
                    className="mt-1.5 text-sm font-semibold leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {cert.title}
                  </p>
                  <p
                    className="mt-1 text-xs"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {cert.issuer}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {activeCert && (
        <CertificateModal cert={activeCert} onClose={() => setActiveCert(null)} />
      )}
    </section>
  );
}
