import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { GithubIcon } from '../components/SocialIcons';

const PROJECTS = [
  {
    id: 'billing-system',
    category: 'Full-Stack / Desktop App',
    year: '2024',
    title: 'Billing Machine System',
    problem: 'Manual shop billing led to slow checkouts, calculation mistakes, and untracked inventory.',
    description:
      'Built an end-to-end billing and inventory desktop application that automates invoicing, tax calculations, and real-time stock updates using a relational SQL backend.',
    highlights: [
      'Reduced manual billing errors by ~40% with automated validation and SQL transaction integrity.',
      'Designed real-time inventory tracking so stock counts stay accurate after every invoice.',
    ],
    decision:
      'Chose Python + SQL + Tkinter for lightweight offline reliability on older retail hardware with zero hosting cost.',
    tech: ['Python', 'SQL', 'Tkinter'],
    github: 'https://github.com/inish2007',
    demo: null,
  },
  {
    id: 'shop-website',
    category: 'Web Development',
    year: '2024',
    title: 'Local Business Storefront Website',
    problem: 'A local retail business lacked an online presence for customers to discover products and reach out.',
    description:
      'Designed and built a fast, mobile-responsive business website showcasing products, store information, and direct inquiry paths with clean SEO structure.',
    highlights: [
      'Optimized for mobile-first browsing with lightweight semantic HTML, CSS, and vanilla JS.',
      'Improved online discoverability and streamlined customer inquiries for the business owner.',
    ],
    decision:
      'Skipped heavy frameworks in favor of semantic HTML/CSS/JS so the site loads in under a second on low-bandwidth mobile connections.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/inish2007',
    demo: null,
  },
  {
    id: 'developer-portfolio',
    category: 'Frontend Engineering',
    year: '2026',
    title: 'Personal Engineering Portfolio',
    problem: 'Consolidated two duplicate portfolios into one fast, accessible, recruiter-friendly site.',
    description:
      'Engineered a modern React 19 + Vite + Tailwind CSS portfolio featuring instant first-screen positioning, structured project case studies, SEO metadata, and a working EmailJS contact flow.',
    highlights: [
      'Removed heavy blocking boot screens and 3D hero payloads to keep load times fast on mobile.',
      'Added full SEO metadata, Open Graph social preview banner, sitemap, and resume download.',
    ],
    decision:
      'Prioritized a 2-font typographic system (Inter + JetBrains Mono) and clear hierarchy so recruiters can scan the site in 30 seconds.',
    tech: ['React 19', 'Vite', 'Tailwind CSS', 'Framer Motion', 'EmailJS'],
    github: 'https://github.com/inish2007/portfolio',
    demo: 'https://portfolio-inishkumar.vercel.app/',
  },
];

function CaseStudyModal({ project, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" />
      <motion.div
        className="relative w-full max-w-2xl rounded-2xl border border-slate-700/80 bg-[#0b1020] p-6 shadow-2xl sm:p-8"
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.18 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <p className="font-mono text-xs text-sky-400">
              {project.category} · {project.year}
            </p>
            <h3 id="case-study-title" className="mt-1 text-2xl font-bold text-white">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close project details"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm leading-relaxed text-slate-300">
          <div>
            <h4 className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Problem
            </h4>
            <p>{project.problem}</p>
          </div>

          <div>
            <h4 className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Solution
            </h4>
            <p>{project.description}</p>
          </div>

          <div>
            <h4 className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Impact &amp; Engineering Highlights
            </h4>
            <ul className="space-y-1.5 pl-4">
              {project.highlights.map((item) => (
                <li key={item} className="list-disc text-slate-200">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-sky-400/20 bg-sky-400/5 p-4">
            <h4 className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-400">
              Key Technical Decision
            </h4>
            <p className="text-slate-200">{project.decision}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span
                key={item}
                className="rounded-md border border-slate-700/80 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-800 pt-5">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm"
          >
            <GithubIcon size={15} />
            GitHub Repository
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-sm"
            >
              <ExternalLink size={15} aria-hidden="true" />
              Live Demo
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" ref={ref} className="section-shell" aria-labelledby="projects-heading">
      <div className="section-inner">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
        >
          <p className="section-label mb-2">Projects</p>
          <h2 id="projects-heading" className="section-header">
            Selected Work
          </h2>
          <p className="mt-3 max-w-2xl text-base text-slate-400">
            Focused projects solving real problems — click any card for engineering notes and
            design decisions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              className="surface-card group flex flex-col p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.08, duration: 0.4 }}
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium text-sky-400">
                  {project.category}
                </span>
                <span className="font-mono text-[11px] text-slate-500">{project.year}</span>
              </div>

              <h3 className="text-xl font-bold text-white transition-colors group-hover:text-sky-300">
                {project.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{project.problem}</p>

              <ul className="mt-4 space-y-2 text-sm text-slate-400">
                {project.highlights.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-400" aria-hidden="true" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-700/70 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-800/80 pt-5 text-sm">
                <div className="flex items-center gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-slate-200 transition-colors hover:text-sky-400"
                  >
                    <GithubIcon size={15} />
                    Code
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-sky-400 transition-colors hover:text-sky-300"
                    >
                      Live
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="font-mono text-xs text-slate-400 transition-colors hover:text-white"
                >
                  Case study →
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <CaseStudyModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
