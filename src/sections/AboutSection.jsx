import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const QUICK_FACTS = [
  { label: 'Education', value: 'B.Tech CSE (AI & ML)' },
  { label: 'Currently Learning', value: 'Applied ML, LLMs, Node.js' },
  { label: 'Automation Stack', value: 'n8n, APIs, Prompt Engineering' },
  { label: 'Looking For', value: 'AI/ML & Full-Stack Internships' },
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" ref={ref} className="section-shell" aria-labelledby="about-heading">
      <div className="section-inner">
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
        >
          <p className="section-label mb-2">About</p>
          <h2 id="about-heading" className="section-header">
            A Bit About Me
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <motion.div
            className="space-y-4 text-base leading-relaxed text-slate-300 lg:col-span-7"
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.05 }}
          >
            <p>
              I&apos;m <strong className="font-semibold text-white">K Inish Kumar</strong>, a
              B.Tech Computer Science (AI &amp; ML) student who enjoys turning clear thinking into
              practical software. I prefer understanding how systems work underneath before
              building on top of them.
            </p>
            <p>
              Right now, I&apos;m deepening my skills in applied machine learning, intelligent
              automation with n8n, and full-stack web development with React and Python. Next, I
              want to join an engineering team for an internship where I can contribute to real
              production systems and learn from experienced builders.
            </p>
            <p className="text-slate-400">
              Outside coursework, I like experimenting with workflow automations that eliminate
              boring repetitive tasks and exploring clean UI/UX design.
            </p>
          </motion.div>

          <motion.div
            className="surface-card p-6 lg:col-span-5"
            initial={{ opacity: 0, y: 18 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.12 }}
          >
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
              At a Glance
            </h3>
            <dl className="divide-y divide-slate-800/80 text-sm">
              {QUICK_FACTS.map((fact) => (
                <div key={fact.label} className="flex flex-col gap-0.5 py-3 first:pt-0 last:pb-0">
                  <dt className="text-xs text-slate-400">{fact.label}</dt>
                  <dd className="font-medium text-slate-100">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}