import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Check, Copy, FileText, Mail, Play } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';

const PROOF_CARDS = [
  {
    title: 'Top 3 of 40',
    subtitle: 'AiMORA Project Expo 2026',
    href: '#achievements',
  },
  {
    title: 'Patent application',
    subtitle: 'Published · Co-inventor',
    href: '#achievements',
  },
  {
    title: 'RescueMesh-AI',
    subtitle: 'Offline-first Android app',
    href: '#projects',
  },
];

export default function HeroSection() {
  const [copied, setCopied] = useState(false);
  const glassRef = useRef(null);

  useEffect(() => {
    const el = glassRef.current;
    if (!el) return undefined;

    const canReflect = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    );
    if (!canReflect.matches) return undefined;

    let rafId = 0;
    let relX = 0;
    let relY = 0;
    let lit = false;

    const draw = () => {
      rafId = 0;
      el.style.setProperty('--lg-x', `${relX}px`);
      el.style.setProperty('--lg-y', `${relY}px`);
      if (!lit) {
        lit = true;
        el.classList.add('is-lit');
      }
    };

    const handlePointerMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      const rect = el.getBoundingClientRect();
      relX = e.clientX - rect.left;
      relY = e.clientY - rect.top;
      if (!rafId) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const handlePointerLeave = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lit = false;
      el.classList.remove('is-lit');
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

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

      <div className="container-page relative flex min-h-[calc(100dvh-3.5rem)] flex-col justify-center pt-5 pb-6 md:min-h-[calc(100svh-4rem)] md:pt-10 md:pb-8">
        <div className="grid w-full grid-cols-1 items-center gap-5 md:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column (60%) */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <p
              className="mb-2.5 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium md:mb-4"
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
              <span className="whitespace-nowrap">Python &middot; TypeScript &middot; React</span>{' '}
              <span className="hidden md:inline">&middot; </span>
              <span className="whitespace-nowrap">Node.js &middot; Kotlin &middot; SQL</span>
            </p>

            {/* 3-Tier CTA Hierarchy: Primary + Secondary + Ghost */}
            <div className="mt-4 flex flex-wrap items-center gap-3 md:mt-6">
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
              <a
                href="#intro-reel"
                className="hero-social-link inline-flex min-h-11 items-center gap-2 whitespace-nowrap px-2.5 py-2 text-sm font-medium sm:min-h-0"
              >
                <span
                  className="flex h-6 w-6 items-center justify-center rounded-full border"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--bg-surface)',
                    color: 'var(--text-primary)',
                  }}
                  aria-hidden="true"
                >
                  <Play size={10} className="translate-x-[0.5px] fill-current" />
                </span>
                Watch Intro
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

          {/* Right Column (40%) — Apple Liquid Glass portrait frame */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <div
              ref={glassRef}
              className="liquid-glass relative aspect-[3/4] w-full max-w-[160px] overflow-hidden rounded-2xl sm:max-w-[272px]"
            >
              {/* Subtle #2563EB backlight behind shoulders */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 40%, var(--portrait-backlight), transparent 68%)',
                }}
                aria-hidden="true"
              />

              {/* Tighter portrait crop */}
              <img
                src={PROFILE.portrait.src}
                alt={PROFILE.portrait.alt}
                width={PROFILE.portrait.width}
                height={PROFILE.portrait.height}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="relative z-10 h-full w-full scale-[1.06] object-cover object-top"
              />

              {/* Seamless bottom gradient fade */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24"
                style={{
                  background:
                    'linear-gradient(to top, var(--portrait-fade) 0%, transparent 100%)',
                }}
                aria-hidden="true"
              />

              {/* Top-edge Liquid Glass sheen */}
              <div className="liquid-glass__sheen" aria-hidden="true" />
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
                <p
                  className="text-sm font-semibold leading-snug"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {card.title}
                </p>
                <p className="mt-0.5 text-xs leading-snug" style={{ color: 'var(--text-secondary)' }}>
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
