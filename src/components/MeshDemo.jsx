import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

const STEPS = [
  { id: 1, caption: 'Report shared directly' },
  { id: 2, caption: 'Peer disconnected' },
  { id: 3, caption: 'Saved on device' },
  { id: 4, caption: 'Peer reconnected' },
  { id: 5, caption: 'Sent on reconnect' },
];

const STEP_TIMINGS = [0, 1700, 3100, 4900, 6200]; // ~8s total storyboard

function StaticThreePanel() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {[
        { title: '1. Connected', desc: 'Report shared directly from Phone A to Phone B.', badge: 'Online', color: '#10b981' },
        { title: '2. Queued', desc: 'Phone B disconnects. New report waits safely on Phone A.', badge: 'Saved locally', color: 'var(--mesh-amber)' },
        { title: '3. Delivered', desc: 'Phone B reconnects. Queued report delivers with confirmation.', badge: 'Sent', color: '#10b981' },
      ].map((panel) => (
        <div
          key={panel.title}
          className="rounded-xl border p-4"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <span
            className="font-mono-code inline-block rounded-full border px-2 py-0.5 text-[11px] font-medium"
            style={{
              color: panel.color,
              borderColor: `color-mix(in srgb, ${panel.color} 35%, transparent)`,
            }}
          >
            {panel.badge}
          </span>
          <h4 className="mt-2 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            {panel.title}
          </h4>
          <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {panel.desc}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function MeshDemo() {
  const containerRef = useRef(null);
  const timersRef = useRef([]);
  const inViewRef = useRef(false);

  const [prefersReduced, setPrefersReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [step, setStep] = useState(1);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event) => setPrefersReduced(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const runSequence = () => {
    clearTimers();
    setStep(1);
    STEP_TIMINGS.slice(1).forEach((ms, idx) => {
      const id = window.setTimeout(() => setStep(idx + 2), ms);
      timersRef.current.push(id);
    });
    // Loop continuously while visible
    const loopId = window.setTimeout(() => {
      if (inViewRef.current) runSequence();
    }, 8400);
    timersRef.current.push(loopId);
  };

  useEffect(() => {
    if (prefersReduced) return undefined;
    const el = containerRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!inViewRef.current) {
            inViewRef.current = true;
            runSequence();
          }
        } else {
          inViewRef.current = false;
          clearTimers();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => {
      inViewRef.current = false;
      observer.disconnect();
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReduced]);

  const currentCaption = STEPS[step - 1]?.caption || STEPS[0].caption;
  const connected = step === 1 || step >= 4;
  const peerMovedAway = step === 2 || step === 3;
  const showQueuedOnA = step === 3 || step === 4;
  const delivered = step === 5;

  return (
    <div
      ref={containerRef}
      className="no-print surface-card mt-8 p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p
            className="font-mono-code text-[11px] font-medium uppercase tracking-wider"
            style={{ color: 'var(--accent-text)' }}
          >
            RescueMesh-AI · Store-and-Forward
          </p>
          <p className="mt-0.5 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            Illustration of store-and-forward
          </p>
        </div>

        {!prefersReduced && (
          <button
            type="button"
            onClick={runSequence}
            className="btn-secondary min-h-11 !py-1.5 !px-3 !text-xs md:min-h-0"
            aria-label="Replay store-and-forward illustration"
          >
            <RotateCcw size={13} />
            Replay
          </button>
        )}
      </div>

      {/* Screen-reader full text description */}
      <p className="sr-only">
        Illustration of RescueMesh-AI store-and-forward behavior between two phones: Phone A sends
        a report directly to Phone B while connected. When Phone B moves out of range and the link
        breaks, Phone A saves a new report in its local queue. When Phone B reconnects, the queued
        report is sent and confirmed with a check mark.
      </p>

      {prefersReduced ? (
        <StaticThreePanel />
      ) : (
        <div
          className="overflow-hidden rounded-xl border p-4"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <svg
            viewBox="0 0 600 170"
            className="mx-auto block h-auto w-full max-w-xl"
            role="img"
            aria-label={`Step ${step} of 5: ${currentCaption}`}
          >
            {/* Link line between Phone A and Phone B */}
            <line
              x1="145"
              y1="82"
              x2={peerMovedAway ? '405' : '455'}
              y2="82"
              stroke={connected ? '#3b82f6' : '#ef4444'}
              strokeWidth="2.5"
              strokeDasharray={connected ? '0' : '6 6'}
              style={{
                opacity: connected ? 0.75 : 0.45,
                transition: 'all 500ms ease',
              }}
            />

            {/* Status dot / X on link */}
            {!connected && (
              <g>
                <circle cx="290" cy="82" r="12" fill="#ef4444" fillOpacity="0.16" stroke="#ef4444" strokeWidth="1.5" />
                <line x1="285" y1="77" x2="295" y2="87" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
                <line x1="295" y1="77" x2="285" y2="87" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
              </g>
            )}

            {/* Moving packet: step 1 (direct send) or step 5 (queued delivery) */}
            <g
              style={{
                transform:
                  step === 1
                    ? 'translate(385px, 82px)'
                    : step === 5
                      ? 'translate(385px, 82px)'
                      : 'translate(165px, 82px)',
                opacity: step === 1 || step === 5 ? 1 : 0,
                transition: 'transform 1100ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease',
              }}
            >
              <rect x="-18" y="-12" width="36" height="24" rx="6" fill="#2563eb" />
              <line x1="-10" y1="-3" x2="10" y2="-3" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
              <line x1="-10" y1="4" x2="4" y2="4" stroke="#bfdbfe" strokeWidth="2" strokeLinecap="round" />
            </g>

            {/* Phone A (stationary) */}
            <g transform="translate(80, 26)">
              <rect width="68" height="114" rx="12" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="2" />
              <rect x="22" y="8" width="24" height="4" rx="2" fill="var(--border-strong)" />
              <text x="34" y="42" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">
                Phone A
              </text>
              {/* Local queue badge on Phone A */}
              <g
                style={{
                  opacity: showQueuedOnA ? 1 : 0,
                  transform: showQueuedOnA ? 'translateY(0px)' : 'translateY(6px)',
                  transition: 'all 350ms ease',
                }}
              >
                <rect x="10" y="58" width="48" height="32" rx="6" fill="rgba(245, 158, 11, 0.16)" stroke="var(--mesh-amber)" strokeWidth="1.2" />
                <text x="34" y="73" textAnchor="middle" fill="var(--mesh-amber)" fontSize="8.5" fontWeight="600">
                  QUEUED
                </text>
                <text x="34" y="84" textAnchor="middle" fill="var(--text-secondary)" fontSize="7.5">
                  1 report
                </text>
              </g>
            </g>

            {/* Phone B (moves out of range on steps 2-3) */}
            <g
              style={{
                transform: peerMovedAway ? 'translate(486px, 26px)' : 'translate(452px, 26px)',
                opacity: peerMovedAway ? 0.55 : 1,
                transition: 'transform 600ms ease, opacity 400ms ease',
              }}
            >
              <rect width="68" height="114" rx="12" fill="var(--bg-surface)" stroke={delivered ? '#10b981' : 'var(--border-strong)'} strokeWidth="2" />
              <rect x="22" y="8" width="24" height="4" rx="2" fill="var(--border-strong)" />
              <text x="34" y="42" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">
                Phone B
              </text>

              {/* Check mark on reconnect delivery */}
              <g
                style={{
                  opacity: delivered ? 1 : 0,
                  transform: delivered ? 'scale(1)' : 'scale(0.8)',
                  transformOrigin: '34px 76px',
                  transition: 'all 350ms ease',
                }}
              >
                <circle cx="34" cy="76" r="16" fill="rgba(16, 185, 129, 0.16)" stroke="#10b981" strokeWidth="1.8" />
                <path d="M27 76 L32 81 L42 70" fill="none" stroke="#10b981" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </g>

              {!delivered && (
                <text x="34" y="79" textAnchor="middle" fill={connected ? '#10b981' : '#ef4444'} fontSize="8.5" fontWeight="600">
                  {connected ? 'ONLINE' : 'OFFLINE'}
                </text>
              )}
            </g>
          </svg>

          {/* Step pills & live caption */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {STEPS.map((s) => (
                <span
                  key={s.id}
                  className="h-1.5 rounded-full transition-all duration-300"
                  style={{
                    width: s.id === step ? '18px' : '6px',
                    backgroundColor: s.id === step ? '#3b82f6' : 'var(--border-strong)',
                  }}
                />
              ))}
            </div>
            <p
              className="font-mono-code text-xs font-medium"
              style={{ color: delivered ? 'var(--status-green)' : 'var(--text-primary)' }}
              aria-live="polite"
            >
              {currentCaption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
