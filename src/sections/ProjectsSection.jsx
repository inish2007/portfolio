import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { GithubIcon } from '../components/SocialIcons';

function ProjectSlideshow({ slides, title }) {
  const [index, setIndex] = useState(0);
  const total = slides.length;
  const current = slides[index];

  const prev = (event) => {
    event.stopPropagation();
    setIndex((i) => (i - 1 + total) % total);
  };

  const next = (event) => {
    event.stopPropagation();
    setIndex((i) => (i + 1) % total);
  };

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden border-b"
      style={{
        borderColor: 'var(--border-subtle)',
        background: 'radial-gradient(ellipse 90% 80% at 50% 50%, #1e293b 0%, #090d16 100%)',
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${title} screenshots`}
    >
      <div className="flex h-full w-full items-center justify-center p-2">
        <img
          src={current.src}
          alt={current.alt}
          loading="lazy"
          decoding="async"
          className="h-full max-h-full w-auto max-w-full rounded-lg border border-slate-500/30 object-contain shadow-lg"
        />
      </div>

      {/* Caption pill */}
      <span
        className="pointer-events-none absolute left-2.5 top-2.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-sm"
        style={{
          backgroundColor: 'rgba(9, 13, 22, 0.78)',
          borderColor: 'rgba(148, 163, 184, 0.28)',
          color: '#f8fafc',
        }}
      >
        {current.label}
      </span>

      {/* Prev / Next arrows */}
      <button
        type="button"
        onClick={prev}
        aria-label={`Previous ${title} screenshot`}
        className="absolute left-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-slate-400/30 bg-slate-950/75 text-white backdrop-blur-sm transition-colors hover:bg-blue-600"
      >
        <ChevronLeft size={16} />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label={`Next ${title} screenshot`}
        className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-slate-400/30 bg-slate-950/75 text-white backdrop-blur-sm transition-colors hover:bg-blue-600"
      >
        <ChevronRight size={16} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-slate-950/65 px-2 py-1 backdrop-blur-sm">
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
            className="h-1.5 rounded-full transition-all"
            style={{
              width: idx === index ? '14px' : '6px',
              backgroundColor: idx === index ? '#3b82f6' : 'rgba(248, 250, 252, 0.45)',
            }}
          />
        ))}
      </div>
    </div>
  );
}

function VideoModal({ project, onClose }) {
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
            className="rounded-lg p-1"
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
            className="max-h-[75svh] w-full"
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

  return (
    <section
      id="projects"
      className="section-block border-b"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="container-page">
        <div className="mb-10 max-w-2xl">
          <p
            className="font-mono-code text-xs font-medium uppercase tracking-wider"
            style={{ color: 'var(--accent-text)' }}
          >
            Featured Projects
          </p>
          <h2
            className="mt-2 text-3xl font-bold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Selected Work
          </h2>
          <p className="mt-2.5 text-base" style={{ color: 'var(--text-secondary)' }}>
            Engineering projects pulled from my public GitHub repositories with clear scope and
            individual ownership.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="surface-card surface-card-interactive flex h-full flex-col overflow-hidden"
            >
              {/* Interactive slideshow if slides exist, else single 16:10 image if present */}
              {project.slides && project.slides.length > 0 ? (
                <ProjectSlideshow slides={project.slides} title={project.title} />
              ) : (
                project.image && (
                  <div
                    className="aspect-[16/10] w-full overflow-hidden border-b"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      decoding="async"
                      width={640}
                      height={400}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )
              )}

              <div className="flex flex-1 flex-col p-6">
                <p
                  className="font-mono-code text-xs font-medium"
                  style={{ color: 'var(--accent-text)' }}
                >
                  {project.category}
                </p>

                <h3
                  className="mt-2 text-lg font-semibold tracking-tight"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {project.title}
                </h3>

                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project.problem}
                </p>

                <p
                  className="mt-3 rounded-lg border px-3 py-2 text-xs leading-relaxed"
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

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="font-mono-code rounded-full border px-2.5 py-0.5 text-xs font-medium"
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

                {/* Actions: hide Live Demo completely when null */}
                <div
                  className="mt-auto flex flex-wrap items-center gap-4 border-t pt-4 text-sm font-medium"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 whitespace-nowrap"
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
                      className="inline-flex items-center gap-1.5 whitespace-nowrap"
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
                    className="inline-flex items-center gap-1.5 whitespace-nowrap"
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
      </div>

      {videoProject && (
        <VideoModal project={videoProject} onClose={() => setVideoProject(null)} />
      )}
    </section>
  );
}
