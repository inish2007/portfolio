import { useEffect } from 'react';
import { AppProvider } from './contexts/AppContext';
import { useApp } from './contexts/useApp';
import NavHUD from './components/NavHUD';
import HeroSection from './sections/HeroSection';
import ProjectsSection from './sections/ProjectsSection';
import SkillsSection from './sections/SkillsSection';
import AchievementsSection from './sections/AchievementsSection';
import AboutSection from './sections/AboutSection';
import ContactSection from './sections/ContactSection';

const SECTION_IDS = ['hero', 'projects', 'skills', 'achievements', 'about', 'contact'];

function ScrollTracker() {
  const { setActiveSection } = useApp();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-90px 0px -65% 0px',
        threshold: 0.1,
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [setActiveSection]);

  return null;
}

function Footer() {
  return (
    <footer className="border-t border-slate-800/80 px-5 py-8 md:px-8">
      <div className="mx-auto flex max-w-[68rem] flex-col items-center justify-between gap-4 text-sm text-slate-400 sm:flex-row">
        <p>© {new Date().getFullYear()} K Inish Kumar. Built with React &amp; Tailwind CSS.</p>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/inish2007"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/k-inish-kumar/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            LinkedIn
          </a>
          <a href="mailto:inishk3@gmail.com" className="transition-colors hover:text-white">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <AppProvider>
      <div className="main-page-shell">
        <NavHUD />
        <ScrollTracker />
        <main id="main-content">
          <HeroSection />
          <div className="section-sep mx-auto max-w-[68rem]" />
          <ProjectsSection />
          <div className="section-sep mx-auto max-w-[68rem]" />
          <SkillsSection />
          <div className="section-sep mx-auto max-w-[68rem]" />
          <AchievementsSection />
          <div className="section-sep mx-auto max-w-[68rem]" />
          <AboutSection />
          <div className="section-sep mx-auto max-w-[68rem]" />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </AppProvider>
  );
}
