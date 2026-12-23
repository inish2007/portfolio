import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  ChevronLeft,
  ChevronRight,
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

const CERT_FILTERS = ['All', 'Hackathon', 'Project Expo', 'Certification'];

function handleSpotlightMove(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
}

function CertificateModal({ certs, index, onClose, onChangeIndex }) {
  const cert = certs[index];
  const canNavigate = certs.length > 1;
  const touchStartRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (canNavigate && event.key === 'ArrowLeft') {
        onChangeIndex((index - 1 + certs.length) % certs.length);
      }
      if (canNavigate && event.key === 'ArrowRight') {
        onChangeIndex((index + 1) % certs.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [canNavigate, index, certs.length, onClose, onChangeIndex]);

  const handleTouchStart = (event) => {
    if (!canNavigate || event.touches.length !== 1) return;
    touchStartRef.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  };

  const handleTouchEnd = (event) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!canNavigate || !start || event.changedTouches.length === 0) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        onChangeIndex((index + 1) % certs.length);
      } else {
        onChangeIndex((index - 1 + certs.length) % certs.length);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
    >
      <div
        className="surface-card max-h-[90dvh] w-full max-w-2xl overflow-y-auto p-6 sm:p-7 md:max-h-[90svh]"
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
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg p-1.5 md:h-auto md:w-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            <X size={20} />
          </button>
        </div>

        {cert.image && (
          <div
            className="relative mt-5 flex touch-pan-y justify-center overflow-hidden rounded-xl border p-2"
            style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)' }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <img
              src={cert.image}
              alt={`${cert.title} issued by ${cert.issuer}`}
              className={
                cert.isBadge
                  ? 'max-h-64 w-auto rounded-lg object-contain'
                  : 'max-h-[60dvh] w-full rounded-lg object-contain md:max-h-[60svh]'
              }
            />

            {canNavigate && (
              <>
                <button
                  type="button"
                  onClick={() => onChangeIndex((index - 1 + certs.length) % certs.length)}
                  aria-label="Previous certificate"
                  className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-400/35 bg-slate-950/80 text-white hover:bg-blue-600 md:h-8 md:w-8"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIndex((index + 1) % certs.length)}
                  aria-label="Next certificate"
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-400/35 bg-slate-950/80 text-white hover:bg-blue-600 md:h-8 md:w-8"
                >
                  <ChevronRight size={16} />
                </button>
              </>
            )}
          </div>
        )}

        <p
          className="mt-4 text-sm leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          {cert.description}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          {cert.verifyUrl ? (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary min-h-11 md:min-h-0"
            >
              Verify on Credly
              <ArrowUpRight size={15} />
            </a>
          ) : (
            <span />
          )}

          {canNavigate && (
            <span
              className="font-mono-code text-xs"
              style={{ color: 'var(--text-secondary)' }}
            >
              {index + 1} / {certs.length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AchievementsSection() {
  const [filter, setFilter] = useState('All');
  const [activeIndex, setActiveIndex] = useState(null);

  const visibleCerts =
    filter === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((cert) => cert.category === filter);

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
            className="mt-2 text-3xl font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            Milestones &amp; Certificates
          </h2>
          <p className="mt-2.5 text-base" style={{ color: 'var(--text-secondary)' }}>
            Published patent application, hackathon finishes, leadership, and client web work.
          </p>
        </div>

        {/* 4-Card Overview Grid (featured emphasis on Patent & AiMORA) */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((item) => {
            const Icon = ICONS[item.icon] || Award;
            const isExternal = item.link?.startsWith('http');
            return (
              <div
                key={item.id}
                id={`achievement-${item.id}`}
                onMouseMove={handleSpotlightMove}
                className="surface-card surface-card-interactive spotlight-card scroll-mt-20 flex flex-col p-6"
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
                  className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3.5 text-xs whitespace-nowrap md:flex-nowrap"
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
                        className="inline-flex min-h-11 items-center gap-0.5 font-medium whitespace-nowrap md:min-h-0"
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
                        className="inline-flex min-h-11 items-center gap-0.5 font-medium whitespace-nowrap md:min-h-0"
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

        {/* Certificate Album with Filter Pills */}
        <div id="certificate-album" className="mt-12 scroll-mt-20">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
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
                {visibleCerts.length}
              </span>
            </div>

            <div className="flex flex-wrap gap-2 md:gap-1.5" role="group" aria-label="Filter certificates">
              {CERT_FILTERS.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setFilter(cat);
                      setActiveIndex(null);
                    }}
                    aria-pressed={active}
                    className="toggle-squash min-h-11 rounded-full border px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors md:min-h-0 md:px-3 md:py-1"
                    style={{
                      backgroundColor: active ? 'var(--btn-primary-bg)' : 'var(--bg-surface)',
                      borderColor: active ? 'var(--btn-primary-bg)' : 'var(--border-strong)',
                      color: active ? '#ffffff' : 'var(--text-secondary)',
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCerts.map((cert, idx) => (
              <button
                key={cert.id}
                type="button"
                onMouseMove={handleSpotlightMove}
                onClick={() => setActiveIndex(idx)}
                className="surface-card surface-card-interactive spotlight-card group flex h-full w-full flex-col overflow-hidden text-left"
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
                    width={1024}
                    height={725}
                    className="h-full w-full rounded-md object-cover transition-transform duration-200 group-hover:scale-[1.02]"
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

      {activeIndex !== null && visibleCerts[activeIndex] && (
        <CertificateModal
          certs={visibleCerts}
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onChangeIndex={setActiveIndex}
        />
      )}
    </section>
  );
}
