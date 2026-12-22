import { Code2, Layers, Sparkles, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';

const GROUP_ICONS = [Code2, Sparkles, Layers, Wrench];

function handleSpotlightMove(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="section-block border-b"
      style={{
        backgroundColor: 'var(--bg-subtle-tint)',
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
            className="mt-2 text-3xl font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            Technical Stack
          </h2>
          <p className="mt-2.5 text-base" style={{ color: 'var(--text-secondary)' }}>
            Core languages, frameworks, AI tooling, and infrastructure I work with directly.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[idx] || Code2;
            return (
              <div
                key={group.category}
                onMouseMove={handleSpotlightMove}
                className="surface-card surface-card-interactive spotlight-card p-6"
              >
                <div className="mb-4 flex items-center gap-2">
                  <Icon size={16} style={{ color: 'var(--accent-text)' }} aria-hidden="true" />
                  <h3
                    className="text-sm font-semibold tracking-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono-code rounded-full border px-3 py-1 text-xs font-medium transition-colors"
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
