import { useCallback, useEffect, useRef, useState } from 'react';
import { Monitor, Pause, Play, Smartphone, Volume2, VolumeX } from 'lucide-react';

function ReelPlayer({ src, poster, aspectClass, label }) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const fadeRafRef = useRef(null);

  const [prefersReduced, setPrefersReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [playing, setPlaying] = useState(!prefersReduced);
  const [muted, setMuted] = useState(true);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const fadeVolume = useCallback(
    (target, durationMs, onComplete) => {
      const el = videoRef.current;
      if (!el) return;
      cancelFade();

      const startVol = el.volume;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / durationMs, 1);
        el.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * progress));
        if (progress < 1) {
          fadeRafRef.current = requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
          if (onComplete) onComplete();
        }
      };

      fadeRafRef.current = requestAnimationFrame(step);
    },
    [cancelFade]
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event) => setPrefersReduced(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Always start muted (no surprise audio)
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    el.volume = 0;
    if (prefersReduced) {
      el.pause();
    } else {
      el.play().catch(() => {});
    }
  }, [src, prefersReduced]);

  // If the user manually unmutes, smoothly fade out and re-mute when scrolling past
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const v = videoRef.current;
        if (!v) return;
        if ((!entry.isIntersecting || entry.intersectionRatio < 0.35) && !v.muted) {
          fadeVolume(0, 450, () => {
            if (videoRef.current) {
              videoRef.current.muted = true;
              setMuted(true);
            }
          });
        }
      },
      { threshold: [0, 0.35, 0.5] }
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      cancelFade();
    };
  }, [src, fadeVolume, cancelFade]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    cancelFade();
    if (el.muted || el.volume === 0) {
      el.muted = false;
      el.volume = 0;
      setMuted(false);
      if (el.paused) el.play().catch(() => {});
      fadeVolume(0.9, 300);
    } else {
      fadeVolume(0, 250, () => {
        if (videoRef.current) {
          videoRef.current.muted = true;
          setMuted(true);
        }
      });
    }
  };

  return (
    <div
      ref={containerRef}
      className={`surface-card relative mx-auto overflow-hidden ${aspectClass}`}
      style={{ backgroundColor: '#090d16' }}
    >
      <video
        ref={videoRef}
        key={src}
        src={src}
        poster={poster}
        autoPlay={!prefersReduced}
        loop
        muted
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label={label}
        className="h-full w-full object-cover"
      />

      <div className="absolute bottom-3 right-3 flex items-center gap-2">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute intro reel' : 'Mute intro reel'}
          aria-pressed={!muted}
          className="toggle-squash inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-400/35 bg-slate-950/75 text-white backdrop-blur-sm transition-colors hover:bg-blue-600"
        >
          {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>

        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? 'Pause intro reel' : 'Play intro reel'}
          className="toggle-squash inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-400/35 bg-slate-950/75 text-white backdrop-blur-sm transition-colors hover:bg-blue-600"
        >
          {playing ? <Pause size={15} /> : <Play size={15} className="translate-x-[1px]" />}
        </button>
      </div>
    </div>
  );
}

export default function IntroReelSection() {
  const [desktopFormat, setDesktopFormat] = useState('landscape');

  return (
    <section
      aria-label="Motion Graphics Intro Reel"
      className="no-print border-b py-12 md:py-16"
      style={{
        backgroundColor: 'var(--bg-subtle-tint)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="container-page">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              className="font-mono-code text-xs font-medium uppercase tracking-wider"
              style={{ color: 'var(--accent-text)' }}
            >
              Intro Reel · 10s
            </p>
            <h2
              className="mt-1.5 text-2xl font-bold"
              style={{ color: 'var(--text-primary)' }}
            >
              Quick Visual Snapshot
            </h2>
            <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
              Muted by default &middot; tap sound to listen, fades out when you scroll past.
            </p>
          </div>

          <div
            className="hidden items-center gap-1 rounded-full border p-1 md:inline-flex"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
            }}
            role="group"
            aria-label="Choose video aspect ratio"
          >
            <button
              type="button"
              onClick={() => setDesktopFormat('landscape')}
              aria-pressed={desktopFormat === 'landscape'}
              className="toggle-squash inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors"
              style={{
                backgroundColor:
                  desktopFormat === 'landscape' ? 'var(--btn-primary-bg)' : 'transparent',
                color: desktopFormat === 'landscape' ? '#ffffff' : 'var(--text-secondary)',
              }}
            >
              <Monitor size={13} />
              Landscape
            </button>
            <button
              type="button"
              onClick={() => setDesktopFormat('portrait')}
              aria-pressed={desktopFormat === 'portrait'}
              className="toggle-squash inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors"
              style={{
                backgroundColor:
                  desktopFormat === 'portrait' ? 'var(--btn-primary-bg)' : 'transparent',
                color: desktopFormat === 'portrait' ? '#ffffff' : 'var(--text-secondary)',
              }}
            >
              <Smartphone size={13} />
              Portrait
            </button>
          </div>
        </div>

        <div className="md:hidden">
          <ReelPlayer
            src="/media/intro-portrait.mp4"
            poster="/media/intro-portrait-poster.jpg"
            aspectClass="aspect-[9/16] max-w-[290px]"
            label="K Inish Kumar 10-second portrait intro reel"
          />
        </div>

        <div className="hidden md:block">
          {desktopFormat === 'landscape' ? (
            <ReelPlayer
              src="/media/intro-landscape.mp4"
              poster="/media/intro-landscape-poster.jpg"
              aspectClass="aspect-video max-w-4xl"
              label="K Inish Kumar 10-second landscape intro reel"
            />
          ) : (
            <ReelPlayer
              src="/media/intro-portrait.mp4"
              poster="/media/intro-portrait-poster.jpg"
              aspectClass="aspect-[9/16] max-w-[320px]"
              label="K Inish Kumar 10-second portrait intro reel"
            />
          )}
        </div>
      </div>
    </section>
  );
}
