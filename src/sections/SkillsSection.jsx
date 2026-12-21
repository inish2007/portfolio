import { SKILL_GROUPS } from '../data/portfolio';

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="section-block border-b"
      style={{
        backgroundColor: 'var(--bg-subtle)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="container-page">
        <div className="mb-10 max-w-2xl">
          <p
            className="font-mono-code text-xs font-medium uppercase tracking-wider"
            style={{ color: 'var(--accent-text)' }}
          >
            Skills
          </p>
          <h2
            className="mt-2 text-3xl font-bold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            Technical Stack
          </h2>
          <p className="mt-2.5 text-base" style={{ color: 'var(--text-secondary)' }}>
            Core languages, frameworks, AI tooling, and infrastructure I work with directly.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group) => (
            <div key={group.category} className="surface-card p-6">
              <h3
                className="mb-4 text-sm font-semibold tracking-tight"
                style={{ color: 'var(--text-primary)' }}
              >
                {group.category}
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono-code rounded-full border px-3 py-1 text-xs font-medium"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
