import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';

export default function HeroSection() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center px-5 pb-16 pt-28 md:px-8"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto grid w-full max-w-[68rem] items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Core Positioning (30-second recruiter scan) */}
        <motion.div
          className="lg:col-span-7"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            Open to AI/ML &amp; Full-Stack Internships
          </div>

          <h1
            id="hero-heading"
            className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
            style={{ lineHeight: 1.08, letterSpacing: '-0.03em' }}
          >
            K Inish Kumar
          </h1>

          <p className="mt-4 text-lg font-medium text-sky-400 sm:text-xl">
            AI/ML-focused CS student building real-world products
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-[1.06rem]">
            I build practical machine learning workflows, automation systems, and full-stack web
            applications from problem definition to clean deployment. Looking for internship roles
            where I can ship measurable impact.
          </p>

          {/* Two clear primary CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={scrollToProjects}
              className="btn-primary w-full sm:w-auto"
            >
              View Projects
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <a
              href="/resume.pdf"
              download="K_Inish_Kumar_Resume.pdf"
              className="btn-secondary w-full sm:w-auto"
            >
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>
          </div>

          {/* Direct quick links */}
          <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-slate-400">
            <a
              href="https://github.com/inish2007"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <GithubIcon size={16} />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/k-inish-kumar/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <LinkedinIcon size={16} />
              LinkedIn
            </a>
            <a
              href="mailto:inishk3@gmail.com"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Mail size={16} aria-hidden="true" />
              inishk3@gmail.com
            </a>
          </div>
        </motion.div>

        {/* Right: Lightweight At-a-Glance Snapshot (fast load, zero WebGL overhead) */}
        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
        >
          <div className="surface-card p-6 sm:p-7">
            <div className="mb-5 flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300 font-mono">
                <Sparkles size={14} className="text-sky-400" aria-hidden="true" />
                PROFILE SNAPSHOT
              </div>
              <span className="font-mono text-[11px] text-slate-500">B.Tech CSE</span>
            </div>

            <dl className="space-y-4 text-sm">
              <div className="flex items-start justify-between gap-4">
                <dt className="text-slate-400">Degree</dt>
                <dd className="text-right font-medium text-slate-100">
                  B.Tech CSE (AI &amp; ML)
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-slate-400">Core Focus</dt>
                <dd className="text-right font-medium text-slate-100">
                  Applied AI, Python, React
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-slate-400">Automation</dt>
                <dd className="text-right font-medium text-slate-100">
                  n8n &amp; LLM Workflows
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-slate-400">Location</dt>
                <dd className="inline-flex items-center gap-1 text-right font-medium text-slate-100">
                  <MapPin size={13} className="text-sky-400" aria-hidden="true" />
                  India
                </dd>
              </div>
            </dl>

            <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/60 p-4 font-mono text-xs leading-relaxed text-slate-300">
              <span className="text-sky-400">const</span> currentGoal ={' '}
              <span className="text-emerald-300">
                &quot;Ship real AI &amp; full-stack products with strong engineering fundamentals.&quot;
              </span>
              ;
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}