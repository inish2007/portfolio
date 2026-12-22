import { useEffect, useState } from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import Navbar from './components/Navbar';
import RecruiterView from './components/RecruiterView';
import IntroReelSection from './components/IntroReelSection';
import GridSpotlight from './components/GridSpotlight';
import HeroSection from './sections/HeroSection';
import ProjectsSection from './sections/ProjectsSection';
import SkillsSection from './sections/SkillsSection';
import AchievementsSection from './sections/AchievementsSection';
import AboutSection from './sections/AboutSection';
import ContactSection from './sections/ContactSection';
import { GithubIcon, LinkedinIcon } from './components/SocialIcons';
import { PROFILE } from './data/portfolio';

const SECTION_IDS = ['hero', 'projects', 'skills', 'achievements', 'about', 'contact'];

function getInitialRecruiterMode() {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('view') === 'recruiter' || window.location.pathname === '/recruiter';
}

function getInitialTheme() {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [recruiterView, setRecruiterView] = useState(getInitialRecruiterMode);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // ignore storage errors
    }
    const meta = document.getElementById('meta-theme-color');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#050507' : '#F8FAFC');
    }
  }, [theme]);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (recruiterView) {
      if (url.pathname !== '/recruiter') {
        url.searchParams.set('view', 'recruiter');
        window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
      }
    } else {
      if (url.pathname === '/recruiter') {
        url.pathname = '/';
      }
      url.searchParams.delete('view');
      window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    }

    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (recruiterView) {
      if (!robotsMeta) {
        robotsMeta = document.createElement('meta');
        robotsMeta.setAttribute('name', 'robots');
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.setAttribute('content', 'noindex, follow');
    } else if (robotsMeta) {
      robotsMeta.remove();
    }
  }, [recruiterView]);

  useEffect(() => {
    if (recruiterView) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );

    SECTION_IDS.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [recruiterView]);

  // Circular theme ripple via View Transitions + clip-path (progressive enhancement)
  const handleToggleTheme = (event) => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canTransition =
      typeof document.startViewTransition === 'function' && !prefersReduced && !recruiterView;

    if (!canTransition) {
      setTheme(nextTheme);
      return;
    }

    const rect = event?.currentTarget?.getBoundingClientRect?.();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 40;
    const y = rect ? rect.top + rect.height / 2 : 32;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    document.documentElement.classList.add('theme-transition');
    const transition = document.startViewTransition(() => {
      document.documentElement.setAttribute('data-theme', nextTheme);
      setTheme(nextTheme);
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 450,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            pseudoElement: '::view-transition-new(root)',
          }
        );
      })
      .catch(() => {});

    transition.finished.finally(() => {
      document.documentElement.classList.remove('theme-transition');
    });
  };

  const handleToggleRecruiterView = () => {
    setRecruiterView((prev) => !prev);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div
      className={`relative isolate min-h-dvh md:min-h-[100svh] ${recruiterView ? '' : 'bg-page-grid'}`}
      style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
      {!recruiterView && <GridSpotlight />}

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        recruiterView={recruiterView}
        onToggleRecruiterView={handleToggleRecruiterView}
      />

      <main>
        {recruiterView ? (
          <RecruiterView />
        ) : (
          <>
            <HeroSection />
            <ProjectsSection />
            <SkillsSection />
            <AchievementsSection />
            <IntroReelSection />
            <AboutSection />
            <ContactSection />
          </>
        )}
      </main>

      <footer
        className="no-print border-t py-8"
        style={{
          backgroundColor: 'var(--bg-subtle-tint)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="container-page flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-center text-sm sm:text-left" style={{ color: 'var(--text-secondary)' }}>
            &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React &amp; Tailwind CSS.
          </p>
          <div className="flex items-center gap-2 md:gap-5" style={{ color: 'var(--text-secondary)' }}>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-11 w-11 items-center justify-center transition-colors hover:opacity-100 md:h-auto md:w-auto"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-11 w-11 items-center justify-center transition-colors hover:opacity-100 md:h-auto md:w-auto"
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email"
              className="inline-flex h-11 w-11 items-center justify-center transition-colors hover:opacity-100 md:h-auto md:w-auto"
            >
              <Mail size={18} />
            </a>
            {!recruiterView && (
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                aria-label="Back to top"
                className="btn-secondary min-h-11 !py-1.5 !px-3 !text-xs md:min-h-0"
              >
                <ArrowUp size={13} />
                Top
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
