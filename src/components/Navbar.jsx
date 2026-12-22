import { useCallback, useEffect, useRef, useState } from 'react';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  recruiterView,
  onToggleRecruiterView,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [pillStyle, setPillStyle] = useState({ x: 0, width: 0, opacity: 0 });

  const navListRef = useRef(null);
  const linkRefs = useRef({});

  const targetId = hoveredId ?? activeSection;

  const updatePill = useCallback((id) => {
    const el = linkRefs.current[id];
    if (!el || !navListRef.current) {
      setPillStyle((prev) => (prev.opacity === 0 ? prev : { ...prev, opacity: 0 }));
      return;
    }
    setPillStyle({
      x: el.offsetLeft,
      width: el.offsetWidth,
      opacity: 1,
    });
  }, []);

  useEffect(() => {
    if (recruiterView) return undefined;
    const raf = requestAnimationFrame(() => updatePill(targetId));
    return () => cancelAnimationFrame(raf);
  }, [targetId, recruiterView, updatePill]);

  useEffect(() => {
    if (recruiterView) return undefined;
    const onResize = () => updatePill(targetId);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, [targetId, recruiterView, updatePill]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 8);
      if (recruiterView) return;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / total)));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [recruiterView]);

  return (
    <header className={`no-print nav ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        {/* Left: Brand */}
        <a
          href="#hero"
          onClick={() => {
            if (recruiterView) onToggleRecruiterView();
            setMenuOpen(false);
          }}
          className="flex shrink-0 items-center gap-2.5 justify-self-start whitespace-nowrap"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold tracking-tight text-white"
            style={{ backgroundColor: '#2563EB' }}
            aria-hidden="true"
          >
            {PROFILE.monogram}
          </span>
          <span
            className="text-sm font-semibold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {PROFILE.name}
          </span>
        </a>

        {/* Center: Optically centered nav links with gliding pill (lg+) */}
        {!recruiterView ? (
          <nav
            ref={navListRef}
            onMouseLeave={() => setHoveredId(null)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                setHoveredId(null);
              }
            }}
            className="relative hidden items-center gap-1 justify-self-center lg:flex"
            aria-label="Primary navigation"
          >
            <span
              className="nav-pill"
              aria-hidden="true"
              style={{
                width: `${pillStyle.width}px`,
                opacity: pillStyle.opacity,
                transform: `translate3d(${pillStyle.x}px, 0, 0)`,
              }}
            />
            {NAV_ITEMS.map((item) => {
              const isHighlighted = targetId === item.id;
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  href={`#${item.id}`}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onFocus={() => setHoveredId(item.id)}
                  className="relative z-10 rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap transition-colors"
                  style={{
                    color: isHighlighted ? 'var(--accent-text)' : 'var(--text-secondary)',
                  }}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        ) : (
          <span className="hidden lg:block" aria-hidden="true" />
        )}

        {/* Right: Actions */}
        <div className="flex shrink-0 items-center gap-2 justify-self-end">
          <button
            type="button"
            onClick={onToggleRecruiterView}
            aria-pressed={recruiterView}
            className="toggle-squash inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors"
            style={{
              backgroundColor: recruiterView ? 'var(--status-green-bg)' : 'var(--bg-surface)',
              borderColor: recruiterView ? 'var(--status-green-border)' : 'var(--border-strong)',
              color: recruiterView ? 'var(--status-green)' : 'var(--text-primary)',
            }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: 'var(--status-green)' }}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Recruiter View</span>
            <span className="sm:hidden">Recruiter</span>
          </button>

          <button
            type="button"
            onClick={(event) => onToggleTheme(event)}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={theme === 'light'}
            className="nav-btn theme-btn toggle-squash inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <a
            href={PROFILE.resumeUrl}
            download
            className="nav-btn resume-btn btn-secondary hidden !py-1.5 !px-3 !text-xs sm:inline-flex"
          >
            <FileText size={14} />
            Resume PDF
          </a>

          {!recruiterView && (
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="toggle-squash inline-flex h-8 w-8 items-center justify-center rounded-lg border lg:hidden"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          )}
        </div>
      </div>

      {/* Sleek 2px scroll reading progress bar (hidden in recruiter mode) */}
      {!recruiterView && (
        <div
          className="scroll-progress-bar"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
      )}

      {/* Origin-aware mobile dropdown */}
      {!recruiterView && menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="menu-origin border-t px-5 py-4 lg:hidden"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap"
                  style={{
                    color: isActive ? 'var(--accent-text)' : 'var(--text-primary)',
                    backgroundColor: isActive ? 'var(--accent-soft)' : 'transparent',
                  }}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={PROFILE.resumeUrl}
              download
              onClick={() => setMenuOpen(false)}
              className="btn-primary mt-2 w-full justify-center"
            >
              <FileText size={15} />
              Download Resume
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
