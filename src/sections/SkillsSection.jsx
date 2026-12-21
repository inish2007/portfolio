import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Brain, Code2, Database, Layout, Wrench } from 'lucide-react';

const SKILL_GROUPS = [
  {
    title: 'Languages',
    icon: Code2,
    items: ['Python', 'C++', 'Java', 'JavaScript', 'SQL'],
  },
  {
    title: 'Frontend',
    icon: Layout,
    items: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    title: 'Backend & Data',
    icon: Database,
    items: ['Node.js (Learning)', 'MySQL', 'REST APIs', 'SQL Modeling'],
  },
  {
    title: 'AI & ML',
    icon: Brain,
    items: ['Machine Learning Workflows', 'Applied AI', 'Prompt Engineering', 'LLM Tooling'],
  },
  {
    title: 'Tools & Automation',
    icon: Wrench,
    items: ['Git & GitHub', 'n8n', 'Vite', 'Vercel', 'VS Code'],
  },
];

export default function SkillsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="skills" ref={ref} className="section-shell" aria-labelledby="skills-heading">
      <div className="section-inner">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
        >
          <p className="section-label mb-2">Skills</p>
          <h2 id="skills-heading" className="section-header">
            Technical Stack
          </h2>
          <p className="mt-3 max-w-2xl text-base text-slate-400">
            Organized by area of work — no arbitrary percentage bars.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                className="surface-card p-6"
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.06, duration: 0.4 }}
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-400/10 text-sky-400 ring-1 ring-sky-400/20">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-white">{group.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-700/70 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}