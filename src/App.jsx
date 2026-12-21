import { useEffect, useState } from 'react';
import { Mail } from 'lucide-react';
import Navbar from './components/Navbar';
import RecruiterView from './components/RecruiterView';
import IntroReelSection from './components/IntroReelSection';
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

  // Sync theme attribute, localStorage, and mobile browser theme-color
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // ignore storage errors
    }
    const meta = document.getElementById('meta-theme-color');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#090D16' : '#F8FAFC');
    }
  }, [theme]);

  // Sync Recruiter View URL & noindex meta tag to avoid duplicate-content indexing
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

  // Active section scroll spy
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

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleToggleRecruiterView = () => {
    setRecruiterView((prev) => !prev);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div
      className="min-h-[100svh]"
      style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
    >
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
            <IntroReelSection />
            <ProjectsSection />
            <SkillsSection />
            <AchievementsSection />
            <AboutSection />
            <ContactSection />
          </>
        )}
      </main>

      <footer
        className="no-print border-t py-8"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="container-page flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            &copy; {new Date().getFullYear()} {PROFILE.name}. Built with React &amp; Tailwind CSS.
          </p>
          <div className="flex items-center gap-5" style={{ color: 'var(--text-secondary)' }}>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="transition-colors hover:opacity-100"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="transition-colors hover:opacity-100"
            >
              <LinkedinIcon size={18} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email"
              className="transition-colors hover:opacity-100"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
