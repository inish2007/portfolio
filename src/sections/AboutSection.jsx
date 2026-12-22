import { GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="section-block border-b"
      style={{
        backgroundColor: 'var(--bg-subtle-tint)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="container-page">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <p
              className="font-mono-code text-xs font-medium uppercase tracking-wider"
              style={{ color: 'var(--accent-text)' }}
            >
              About
            </p>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              Background
            </h2>
          </div>

          <div className="lg:col-span-8">
            <p
              className="max-w-2xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--text-secondary)' }}
            >
              {PROFILE.about}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <span
                className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <GraduationCap size={14} style={{ color: 'var(--accent-text)' }} />
                {PROFILE.college} &middot; Class of {PROFILE.graduationYear}
              </span>
              <span
                className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <MapPin size={14} style={{ color: 'var(--accent-text)' }} />
                {PROFILE.location}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
