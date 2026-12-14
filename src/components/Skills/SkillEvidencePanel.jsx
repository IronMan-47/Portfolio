import { ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils.js';
import { TIER_META } from './skillsConfig.js';

/** Sticky inspector showing verified project usage for the selected skill. */
export function SkillEvidencePanel({ selection }) {
  if (!selection) {
    return (
      <aside className="nova-card rounded-3xl p-6 lg:sticky lg:top-24 lg:col-span-4">
        <span className="nova-micro-label text-[var(--accent)]">Verified Stack Evidence</span>
        <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
          No matching skills in this filter. Reset the category or toggle to inspect stack evidence.
        </p>
      </aside>
    );
  }

  const { groupTitle, groupEvidence, item } = selection;
  const tierConfig = TIER_META[item.tier] || TIER_META.verified;

  return (
    <aside
      aria-live="polite"
      className="nova-card rounded-3xl p-6 lg:sticky lg:top-24 lg:col-span-4"
    >
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
        <span className="nova-micro-label text-[var(--accent)]">Verified Stack Evidence</span>
        <span
          className={cn(
            'rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase',
            tierConfig.badgeClass,
          )}
        >
          {tierConfig.badgeLabel}
        </span>
      </div>

      <div className="mt-5">
        <p className="font-mono text-[11px] text-[var(--text-subtle)]">{groupTitle}</p>
        <h3 className="mt-1 font-display text-2xl font-semibold text-[var(--text-primary)]">
          {item.name}
        </h3>

        <div className="mt-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4">
          <span className="nova-micro-label text-[var(--text-subtle)]">Practical Application</span>
          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
            {item.usedIn}
          </p>
        </div>

        {groupEvidence ? (
          <div className="mt-3 rounded-xl border border-[var(--border-subtle)] px-3.5 py-2.5">
            <span className="nova-micro-label block text-[var(--text-subtle)]">
              Domain Evidence
            </span>
            <p className="mt-1 font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
              {groupEvidence}
            </p>
          </div>
        ) : null}
      </div>

      <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
        <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
          Click any technology pill to inspect where it was built and tested. Ongoing exploration
          topics sit separately below Achievements.
        </p>

        {item.projectLink ? (
          <a
            href={item.projectLink}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] transition-opacity hover:opacity-80"
          >
            <span>Jump to Selected Projects</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </aside>
  );
}
