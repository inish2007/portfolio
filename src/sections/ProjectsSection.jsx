import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, Play, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { GithubIcon } from '../components/SocialIcons';
import MeshDemo from '../components/MeshDemo';

function handleSpotlightMove(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
}

function withViewTransition(callback) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typeof document.startViewTransition === 'function' && !prefersReduced) {
    document.startViewTransition(callback);
  } else {
    callback();
  }
}

function ProjectSlideshow({ slides, title, onZoom }) {
  const [index, setIndex] = useState(0);
  const touchStartRef = useRef(null);
  const didSwipeRef = useRef(false);
  const total = slides.length;
  const current = slides[index];

  const prev = (event) => {
    event?.stopPropagation();
    setIndex((i) => (i - 1 + total) % total);
  };

  const next = (event) => {
    event?.stopPropagation();
    setIndex((i) => (i + 1) % total);
  };

  const handleTouchStart = (event) => {
    if (event.touches.length !== 1) return;
    didSwipeRef.current = false;
    touchStartRef.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  };

  const handleTouchEnd = (event) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || event.changedTouches.length === 0) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      didSwipeRef.current = true;
      if (dx < 0) {
        setIndex((i) => (i + 1) % total);
      } else {
        setIndex((i) => (i - 1 + total) % total);
      }
    }
  };

  return (
    <div
      className="group relative aspect-[16/9] w-full touch-pan-y overflow-hidden border-b"
      style={{
        borderColor: 'var(--border-subtle)',
        background: 'radial-gradient(ellipse 90% 80% at 50% 50%, #1e293b 0%, #090d16 100%)',
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${title} screenshots`}
    >
      <div className="flex h-full w-full items-center justify-center p-2.5">
        <button
          type="button"
          onClick={() => {
            if (didSwipeRef.current) {
              didSwipeRef.current = false;
              return;
            }
            onZoom(slides, index, title);
          }}
          aria-label={`Inspect ${current.label} full size`}
          className="flex h-full w-full cursor-zoom-in items-center justify-center"
        >
          <img
            src={current.src}
            alt={current.alt}
            loading="lazy"
            decoding="async"
            width={640}
            height={360}
            className="h-full max-h-full w-auto max-w-full rounded-lg border border-slate-500/30 object-contain shadow-lg transition-transform duration-200 group-hover:scale-[1.015]"
          />
        </button>
      </div>

      {/* Caption pill */}
      <span
        className="pointer-events-none absolute left-2.5 top-2.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]"
        style={{
          backgroundColor: 'rgba(9, 13, 22, 0.78)',
          borderColor: 'rgba(148, 163, 184, 0.28)',
          color: '#f8fafc',
        }}
      >
        {current.label}
      </span>

      {/* Zoom hint icon */}
      <span
        className="pointer-events-none absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-slate-400/25 bg-slate-950/65 text-slate-200 opacity-80 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-opacity md:opacity-0 md:group-hover:opacity-100"
        aria-hidden="true"
      >
        <Maximize2 size={13} />
      </span>

      {/* Prev / Next arrows */}
      <button
        type="button"
        onClick={prev}
        aria-label={`Previous ${title} screenshot`}
        className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-400/30 bg-slate-950/75 text-white backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] transition-colors hover:bg-blue-600 md:h-7 md:w-7"
      >
        <ChevronLeft size={16} />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label={`Next ${title} screenshot`}
        className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-400/30 bg-slate-950/75 text-white backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] transition-colors hover:bg-blue-600 md:h-7 md:w-7"
      >
        <ChevronRight size={16} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-slate-950/65 px-2 py-0.5 backdrop-blur-sm md:gap-1.5 md:py-1">
        {slides.map((slide, idx) => (
          <button
            key={slide.src}
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              setIndex(idx);
            }}
            aria-label={`Show ${slide.label}`}
            aria-current={idx === index ? 'true' : undefined}
            className="flex items-center justify-center p-2 md:p-0"
          >
            <span
              className="block h-1.5 rounded-full transition-all"
              style={{
                width: idx === index ? '14px' : '6px',
                backgroundColor: idx === index ? '#3b82f6' : 'rgba(248, 250, 252, 0.45)',
              }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

function ImageLightbox({ data, onClose, onChangeIndex }) {
  const { slides, index, title } = data;
  const current = slides[index];
  const canNavigate = slides.length > 1;
  const touchStartRef = useRef(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (canNavigate && event.key === 'ArrowLeft') {
        onChangeIndex((index - 1 + slides.length) % slides.length);
      }
      if (canNavigate && event.key === 'ArrowRight') {
        onChangeIndex((index + 1) % slides.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [canNavigate, index, slides.length, onClose, onChangeIndex]);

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
        onChangeIndex((index + 1) % slides.length);
      } else {
        onChangeIndex((index - 1 + slides.length) % slides.length);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} screenshot viewer`}
    >
      <div
        className="surface-card relative w-full max-w-4xl overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className="flex items-center justify-between border-b px-5 py-3"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            {title}
            {current.label ? ` — ${current.label}` : ''}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close screenshot viewer"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg p-1 md:h-auto md:w-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            <X size={20} />
          </button>
        </div>

        <div
          className="relative flex touch-pan-y items-center justify-center bg-slate-950 p-3 sm:p-5"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[75dvh] w-auto max-w-full rounded-lg object-contain md:max-h-[75svh]"
          />

          {canNavigate && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((index - 1 + slides.length) % slides.length)}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-400/35 bg-slate-950/80 text-white hover:bg-blue-600 md:h-9 md:w-9"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((index + 1) % slides.length)}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-400/35 bg-slate-950/80 text-white hover:bg-blue-600 md:h-9 md:w-9"
              >
                <ChevronRight size={18} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function VideoModal({ project, onClose }) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
    >
      <div
        className="surface-card w-full max-w-2xl overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className="flex items-center justify-between border-b px-5 py-3.5"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <h3
            id="video-modal-title"
            className="text-base font-semibold"
            style={{ color: 'var(--text-primary)' }}
          >
            {project.title} — Demo Video
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo video"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg p-1 md:h-auto md:w-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            <X size={20} />
          </button>
        </div>
        <div className="bg-black">
          <video
            src={project.videoUrl}
            controls
            autoPlay
            playsInline
            className="max-h-[75dvh] w-full md:max-h-[75svh]"
          >
            Your browser does not support video playback.
          </video>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [videoProject, setVideoProject] = useState(null);
  const [lightbox, setLightbox] = useState(null);

  const openLightbox = (slides, index, title) => {
    withViewTransition(() => setLightbox({ slides, index, title }));
  };

  const closeLightbox = () => {
    withViewTransition(() => setLightbox(null));
  };

  return (
    <section
      id="projects"
      className="section-block border-b !pt-12 md:!pt-14"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="container-page">
        <div className="mb-8 max-w-2xl">
          <p
            className="font-mono-code text-xs font-medium uppercase tracking-wider"
            style={{ color: 'var(--accent-text)' }}
          >
            Featured Projects
          </p>
          <h2
            className="mt-2 text-3xl font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            Selected Work
          </h2>
          <p className="mt-2.5 text-base" style={{ color: 'var(--text-secondary)' }}>
            What I built, and my role in each. Click any screenshot to inspect full size.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              id={`project-${project.id}`}
              onMouseMove={handleSpotlightMove}
              className="surface-card surface-card-interactive spotlight-card scroll-mt-20 flex h-full flex-col overflow-hidden"
            >
              {project.slides && project.slides.length > 0 ? (
                <ProjectSlideshow
                  slides={project.slides}
                  title={project.title}
                  onZoom={openLightbox}
                />
              ) : (
                project.image && (
                  <div
                    className="group relative aspect-[16/9] w-full overflow-hidden border-b"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      background:
                        'radial-gradient(ellipse 90% 80% at 50% 50%, #1e293b 0%, #090d16 100%)',
                    }}
                  >
                    <div className="flex h-full w-full items-center justify-center p-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          openLightbox(
                            [{ src: project.image, alt: project.imageAlt, label: project.title }],
                            0,
                            project.title
                          )
                        }
                        aria-label={`Inspect ${project.title} screenshot full size`}
                        className="flex h-full w-full cursor-zoom-in items-center justify-center"
                      >
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          loading="lazy"
                          decoding="async"
                          width={640}
                          height={360}
                          className="h-full max-h-full w-auto max-w-full rounded-lg border border-slate-500/30 object-contain shadow-lg transition-transform duration-200 group-hover:scale-[1.015]"
                        />
                      </button>
                    </div>

                    {project.imageLabel && (
                      <span
                        className="pointer-events-none absolute left-2.5 top-2.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-sm"
                        style={{
                          backgroundColor: 'rgba(9, 13, 22, 0.78)',
                          borderColor: 'rgba(148, 163, 184, 0.28)',
                          color: '#f8fafc',
                        }}
                      >
                        {project.imageLabel}
                      </span>
                    )}

                    <span
                      className="pointer-events-none absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-slate-400/25 bg-slate-950/65 text-slate-200 opacity-80 backdrop-blur-sm transition-opacity md:opacity-0 md:group-hover:opacity-100"
                      aria-hidden="true"
                    >
                      <Maximize2 size={13} />
                    </span>
                  </div>
                )
              )}

              <div className="flex flex-1 flex-col p-4">
                <p
                  className="font-mono-code text-[11px] font-medium"
                  style={{ color: 'var(--accent-text)' }}
                >
                  {project.category}
                </p>

                <h3
                  className="mt-0.5 text-base font-semibold tracking-tight"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {project.title}
                </h3>

                <p
                  className="mt-1 text-xs leading-snug"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.problem}
                </p>

                <p
                  className="mt-2 rounded-lg border px-2.5 py-1.5 text-[11px] leading-snug"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                    My role:{' '}
                  </span>
                  {project.role}
                </p>

                <div className="mb-3 mt-2.5 flex flex-wrap gap-1">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="font-mono-code rounded-full border px-2 py-0.5 text-[10px] font-medium"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div
                  className="mt-auto flex flex-wrap items-center gap-4 border-t pt-2.5 text-xs font-medium"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1 whitespace-nowrap md:min-h-0"
                      style={{ color: 'var(--accent-text)' }}
                    >
                      Live Demo
                      <ArrowUpRight size={15} />
                    </a>
                  )}
                  {project.videoUrl && (
                    <button
                      type="button"
                      onClick={() => setVideoProject(project)}
                      className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap md:min-h-0"
                      style={{ color: 'var(--accent-text)' }}
                    >
                      <Play size={14} />
                      Demo Video
                    </button>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap md:min-h-0"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <GithubIcon size={15} />
                    GitHub
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Standout RescueMesh store-and-forward illustration */}
        <MeshDemo />
      </div>

      {videoProject && (
        <VideoModal project={videoProject} onClose={() => setVideoProject(null)} />
      )}

      {lightbox && (
        <ImageLightbox
          data={lightbox}
          onClose={closeLightbox}
          onChangeIndex={(nextIdx) =>
            setLightbox((prev) => (prev ? { ...prev, index: nextIdx } : null))
          }
        />
      )}
    </section>
  );
}
