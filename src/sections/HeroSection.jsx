import { useState } from 'react';
import { ArrowRight, Check, Copy, FileText, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';

export default function HeroSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      {/* Soft blue spotlight (page-wide 24px grid shows through underneath) */}
      <div className="bg-hero-spotlight pointer-events-none absolute inset-0" aria-hidden="true" />

      <div
        className="container-page relative flex items-center py-8 md:py-10"
        style={{ minHeight: 'min(calc(100svh - 4rem), 720px)' }}
      >
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (60%) */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <p
              className="mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium"
              style={{
                backgroundColor: 'var(--status-green-bg)',
                borderColor: 'var(--status-green-border)',
                color: 'var(--status-green)',
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--status-green)' }}
                aria-hidden="true"
              />
              {PROFILE.availability}
            </p>

            <h1
              className="text-4xl font-bold sm:text-5xl lg:text-[3.35rem]"
              style={{ color: 'var(--text-primary)', lineHeight: 1.06 }}
            >
              {PROFILE.name}
            </h1>

            <p
              className="mt-2.5 text-xl font-semibold tracking-tight sm:text-2xl"
              style={{ color: 'var(--accent-text)', lineHeight: 1.3 }}
            >
              {PROFILE.role}
            </p>

            <p
              className="mt-4 max-w-xl text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {PROFILE.intro}
            </p>

            {/* Primary CTAs — single line */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary">
                View Projects
                <ArrowRight size={16} />
              </a>
              <a href={PROFILE.resumeUrl} download className="btn-secondary">
                <FileText size={16} />
                Download Resume
              </a>
            </div>

            {/* Social Strip */}
            <div
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-sm font-medium"
              style={{ color: 'var(--text-secondary)' }}
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:opacity-100"
                style={{ color: 'var(--text-secondary)' }}
              >
                <GithubIcon size={16} />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:opacity-100"
                style={{ color: 'var(--text-secondary)' }}
              >
                <LinkedinIcon size={16} />
                LinkedIn
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-1 py-0.5 transition-colors"
                style={{ color: copied ? 'var(--status-green)' : 'var(--text-secondary)' }}
                aria-label="Copy email address"
              >
                {copied ? <Check size={15} /> : <Mail size={15} />}
                <span>{copied ? 'Copied!' : PROFILE.email}</span>
                {!copied && <Copy size={13} className="opacity-60" aria-hidden="true" />}
              </button>
            </div>

            {/* Compact high-signal proof strip */}
            <p
              className="font-mono-code mt-5 border-t pt-4 text-sm"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--proof-text)',
              }}
            >
              Patent app. published &middot;{' '}
              <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                Top 3/40
              </span>{' '}
              AiMORA &middot; Secretary, INNOV8
            </p>
          </div>

          {/* Right Column (40%) — CSS-framed existing portrait */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div
              className="surface-card relative w-full max-w-[340px] overflow-hidden p-3 sm:max-w-[360px]"
              style={{ background: 'var(--portrait-bg)' }}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-slate-400/20">
                <img
                  src={PROFILE.portrait.src}
                  alt={PROFILE.portrait.alt}
                  width={PROFILE.portrait.width}
                  height={PROFILE.portrait.height}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full origin-bottom scale-[1.10] object-cover object-top"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(9, 13, 22, 0.55) 0%, rgba(9, 13, 22, 0) 35%)',
                  }}
                  aria-hidden="true"
                />
              </div>

              <div
                className="absolute bottom-5 left-5 right-5 rounded-xl border px-3.5 py-2 text-center text-xs font-medium backdrop-blur-md"
                style={{
                  backgroundColor: 'rgba(17, 24, 39, 0.86)',
                  borderColor: 'rgba(148, 163, 184, 0.28)',
                  color: '#F8FAFC',
                }}
              >
                {PROFILE.focusPill}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
