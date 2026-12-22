import { useState } from 'react';
import { ArrowDown, ArrowRight, Check, Copy, FileText, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';

const PROOF_CARDS = [
  {
    title: 'Top 3 of 40',
    subtitle: 'AiMORA Project Expo 2026',
    href: '#achievement-hackathons',
  },
  {
    title: 'Patent application',
    subtitle: 'Published · Co-inventor',
    href: '#achievement-patent',
  },
  {
    title: 'RescueMesh-AI',
    subtitle: 'Offline-first Android app',
    href: '#project-rescuemesh-ai',
  },
];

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

      <div className="container-page relative flex min-h-[calc(100svh-4rem)] flex-col justify-center pt-10 pb-8">
        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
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
              className="text-4xl font-bold sm:text-5xl lg:text-[3.1rem]"
              style={{ color: 'var(--text-primary)', lineHeight: 1.06 }}
            >
              {PROFILE.name}
            </h1>

            <p
              className="mt-2 text-lg font-semibold tracking-tight sm:text-xl"
              style={{ color: 'var(--accent-text)', lineHeight: 1.3 }}
            >
              {PROFILE.role}
            </p>

            <p
              className="mt-4 max-w-xl text-sm leading-relaxed sm:text-base"
              style={{ color: 'var(--text-secondary)' }}
            >
              {PROFILE.intro}
            </p>

            {/* Mono tech line under intro */}
            <p
              className="font-mono-code mt-3 text-xs sm:text-[13px]"
              style={{ color: 'var(--text-muted)' }}
            >
              Python &middot; TypeScript &middot; React &middot; Node.js &middot; Kotlin &middot; SQL
            </p>

            {/* Primary CTAs — single line */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#projects" className="btn-primary min-h-11 sm:min-h-0">
                View Projects
                <ArrowRight size={16} />
              </a>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeDownloadName}
                className="btn-secondary min-h-11 sm:min-h-0"
              >
                <FileText size={16} />
                Download Resume
              </a>
            </div>

            {/* Social Strip */}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap px-2 py-1 sm:min-h-0 sm:px-1.5 sm:py-0.5"
              >
                <GithubIcon size={16} />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap px-2 py-1 sm:min-h-0 sm:px-1.5 sm:py-0.5"
              >
                <LinkedinIcon size={16} />
                LinkedIn
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="hero-social-link inline-flex min-h-11 cursor-pointer items-center gap-1.5 whitespace-nowrap px-2 py-1 sm:min-h-0 sm:px-1.5 sm:py-0.5"
                style={copied ? { color: 'var(--status-green)' } : undefined}
                aria-label="Copy email address"
              >
                {copied ? <Check size={15} /> : <Mail size={15} />}
                <span>{copied ? 'Copied!' : PROFILE.email}</span>
                {!copied && <Copy size={13} className="opacity-60" aria-hidden="true" />}
              </button>
            </div>
          </div>

          {/* Right Column (40%) — CSS-framed existing portrait */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div
              className="surface-card relative w-full max-w-[248px] overflow-hidden p-2 sm:max-w-[264px]"
              style={{ background: 'var(--portrait-bg)' }}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-slate-400/20">
                <img
                  src={PROFILE.portrait.src}
                  alt={PROFILE.portrait.alt}
                  width={PROFILE.portrait.width}
                  height={PROFILE.portrait.height}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_10%]"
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
                className="absolute bottom-3 left-3 right-3 rounded-xl border px-3 py-1.5 text-center text-xs font-medium backdrop-blur-md"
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

        {/* Full-width row of 3 compact proof cards below both columns */}
        <div className="mt-6 grid w-full grid-cols-1 gap-4 md:grid-cols-3">
          {PROOF_CARDS.map((card) => (
            <a
              key={card.title}
              href={card.href}
              className="surface-card surface-card-interactive flex min-h-11 items-center justify-between gap-3 px-4 py-3 transition-colors"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold leading-snug" style={{ color: 'var(--text-primary)' }}>
                  {card.title}
                </p>
                <p className="mt-0.5 text-xs leading-snug" style={{ color: 'var(--text-muted)' }}>
                  {card.subtitle}
                </p>
              </div>
              <ArrowDown
                size={16}
                className="shrink-0"
                style={{ color: 'var(--accent-text)' }}
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
