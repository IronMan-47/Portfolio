import { Compass } from 'lucide-react';
import { EXPLORING_TOPICS } from '../../data/profile.js';

export function Exploring({ topics = EXPLORING_TOPICS }) {
  return (
    <section
      aria-labelledby="exploring-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2.5 flex items-center gap-2">
              <Compass className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span className="nova-micro-label text-[var(--text-muted)]">Ongoing Study</span>
            </div>
            <h2
              id="exploring-heading"
              className="font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--text-primary)] sm:text-3xl"
            >
              Currently Exploring
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[var(--text-muted)]">
            Technologies and architectures I am currently studying and prototyping—kept separate from my project-verified stack and completed builds above.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {topics.map((topic) => (
            <div key={topic.title} className="nova-card rounded-2xl p-4">
              <span className="nova-micro-label text-[var(--accent)]">{topic.focus}</span>
              <h3 className="mt-2 font-display text-sm font-semibold text-[var(--text-primary)]">
                {topic.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                {topic.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
