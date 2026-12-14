import { Compass, Medal, Users } from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/achievements.js';
import { SectionHeading } from '../ui/SectionHeading.jsx';

const CATEGORY_ICONS = {
  Hackathon: Medal,
  Competition: Compass,
  Leadership: Users,
};

export function Achievements({ achievements = ACHIEVEMENTS }) {
  return (
    <section
      id="achievements"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-base)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="04 / Recognition & Experience"
          title="Achievements & Leadership"
          subtitle="Verified hackathon placements, team engineering roles, and campus leadership with concrete outcomes."
        />

        <ol className="mt-12 space-y-4">
          {achievements.map((item, idx) => {
            const Icon = CATEGORY_ICONS[item.category] || Medal;

            return (
              <li
                key={item.id}
                className="nova-card grid gap-6 rounded-2xl p-6 lg:grid-cols-12 lg:items-start lg:gap-8"
              >
                <div className="flex items-center gap-3.5 lg:col-span-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] text-[var(--accent)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="nova-micro-label text-[var(--text-subtle)]">
                      0{idx + 1} · {item.year}
                    </span>
                    <p className="mt-0.5 font-mono text-xs text-[var(--text-secondary)]">
                      {item.category}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-4">
                  <p className="nova-micro-label text-[var(--accent)]">
                    {item.event} · {item.locationOrOrg}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs font-medium text-[var(--text-secondary)]">
                    {item.highlight}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-subtle)]">{item.role}</p>
                </div>

                <div className="space-y-2.5 lg:col-span-5">
                  <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                    <span className="font-mono font-semibold text-[var(--text-primary)] uppercase">
                      Outcome:{' '}
                    </span>
                    {item.accomplishment}
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--text-subtle)]">
                    <span className="font-mono font-semibold text-[var(--accent)] uppercase">
                      Signal:{' '}
                    </span>
                    {item.whyItMatters}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
