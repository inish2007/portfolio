import { useEffect, useRef } from 'react';

const CURSOR_HALF = 300;

export default function EngineeringBackground() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const canHover = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    );
    if (!canHover.matches) return undefined;

    let rafId = 0;
    let clientX = 0;
    let clientY = 0;
    let visible = false;

    const draw = () => {
      rafId = 0;
      const el = cursorRef.current;
      if (!el) return;
      el.style.transform = `translate3d(${clientX - CURSOR_HALF}px, ${clientY - CURSOR_HALF}px, 0)`;
      if (!visible) {
        visible = true;
        el.style.opacity = '1';
      }
    };

    const handlePointerMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      clientX = e.clientX;
      clientY = e.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const handlePointerLeave = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      visible = false;
      if (cursorRef.current) {
        cursorRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.documentElement.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="eng-bg no-print fixed inset-0 -z-10 overflow-hidden pointer-events-none"
    >
      {/* Layer 1: 48px architectural blueprint grid with radial top-center mask */}
      <div className="eng-bg__grid absolute inset-0" />

      {/* Layer 2: Pure radial-gradient royal-blue top glow (no CSS blur filter) */}
      <div className="eng-bg__ambient" />

      {/* Layer 3: Fixed 600px cursor glow moved via translate3d + single rAF */}
      <div ref={cursorRef} className="eng-bg__cursor" />

      {/* Layer 4: Thin 160px light pulses along 48px grid lines */}
      <div className="eng-bg__pulse-h" />
      <div className="eng-bg__pulse-v" />
    </div>
  );
}
