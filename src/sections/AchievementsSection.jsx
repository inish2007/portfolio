import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Briefcase, GraduationCap, Users } from 'lucide-react';

const MILESTONES = [
  {
    icon: GraduationCap,
    period: '2025 – Present',
    role: 'B.Tech in Computer Science Engineering (AI & ML)',
    org: 'Undergraduate Specialization',
    summary:
      'Studying core CS fundamentals (DSA, DBMS, OOP) alongside applied machine learning and intelligent automation.',
    result: 'Applying coursework directly into deployed software and AI/ML projects.',
  },
  {
    icon: Briefcase,
    period: '2024',
    role: 'Billing & Inventory Software Delivery',
    org: 'Independent Project',
    summary:
      'Built a Python + SQL billing desktop system with automated invoice generation and stock tracking for small business operations.',
    result: 'Reduced manual billing errors by ~40% and simplified daily transaction tracking.',
  },
  {
    icon: Users,
    period: 'Ongoing',
    role: 'Hackathons & Collaborative Prototyping',
    org: 'College Technical Community',
    summary:
      'Collaborate in fast-paced technical environments focused on rapid prototyping, problem decomposition, and practical execution.',
    result: 'Strengthened team communication, Git workflows, and shipping under tight deadlines.',
  },
  {
    icon: Award,
    period: '2026',
    role: 'Portfolio & Engineering Consolidation',
    org: 'Open Source / Self-Driven',
    summary:
      'Audited and consolidated two competing portfolios into one optimized React 19 + Vite application with SEO and accessibility.',
    result: 'Eliminated heavy 3D hero payloads and streamlined navigation for faster recruiter review.',
  },
];

export default function AchievementsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="achievements"
      ref={ref}
      className="section-shell"
      aria-labelledby="experience-heading"
    >
      <div className="section-inner">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
        >
          <p className="section-label mb-2">Experience &amp; Milestones</p>
          <h2 id="experience-heading" className="section-header">
            What I&apos;ve Done &amp; Results
          </h2>
          <p className="mt-3 max-w-2xl text-base text-slate-400">
            Action-oriented highlights showing practical outcomes and continuous growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {MILESTONES.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.role}
                className="surface-card flex flex-col p-6"
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.07, duration: 0.4 }}
              >
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-sky-400/10 text-sky-400 ring-1 ring-sky-400/20">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-slate-400">{item.period}</span>
                </div>

                <h3 className="text-lg font-semibold text-white">{item.role}</h3>
                <p className="mt-0.5 text-sm font-medium text-sky-400">{item.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.summary}</p>

                <div className="mt-auto pt-4">
                  <p className="rounded-lg border border-emerald-400/20 bg-emerald-400/5 px-3.5 py-2.5 text-xs leading-relaxed text-emerald-200">
                    <strong className="font-semibold text-emerald-300">Result → </strong>
                    {item.result}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
