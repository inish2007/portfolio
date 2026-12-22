import { useEffect, useRef } from 'react';

const SIZE = 384;
const CELL = 24;
const mod = (n) => ((n % CELL) + CELL) % CELL;

export default function GridSpotlight() {
  const lens = useRef(null);
  const grid = useRef(null);

  useEffect(() => {
    const ok = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    );
    if (!ok.matches) return undefined;

    let x = 0;
    let y = 0;
    let frame = 0;
    let seen = false;

    const draw = () => {
      frame = 0;
      if (!lens.current || !grid.current) return;
      const left = x - SIZE / 2;
      const top = y - SIZE / 2;
      lens.current.style.transform = `translate3d(${left}px, ${top}px, 0)`;
      // Keep the bright lines aligned with the underlying 24px page grid
      grid.current.style.transform = `translate3d(${-mod(left + window.scrollX)}px, ${-mod(top + window.scrollY)}px, 0)`;
      lens.current.style.opacity = '1';
    };

    const queue = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      seen = true;
      queue();
    };
    const scroll = () => {
      if (seen) queue();
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      seen = false;
      if (lens.current) lens.current.style.opacity = '0';
    };

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('scroll', scroll, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('scroll', scroll);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div ref={lens} className="grid-lens" aria-hidden="true">
      <div ref={grid} className="grid-lens__lines" />
    </div>
  );
}
