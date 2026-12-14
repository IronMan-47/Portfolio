import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { SKILL_GROUPS } from '../../data/skills.js';
import { cn } from '../../lib/utils.js';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { SkillEvidencePanel } from './SkillEvidencePanel.jsx';
import { SkillGroupCard } from './SkillGroupCard.jsx';
import { SkillsCategoryTabs } from './SkillsCategoryTabs.jsx';
import {
  buildCategoryTabs,
  filterSkillGroups,
  resolveSelectedSkill,
  summarizeSkills,
} from './skillsConfig.js';

/** Interactive skills showcase backed by verified project evidence. */
export function Skills({ skillGroups = SKILL_GROUPS }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [appliedOnly, setAppliedOnly] = useState(false);
  const [preferredSkillName, setPreferredSkillName] = useState(
    () => skillGroups[0]?.skills?.[0]?.name || null,
  );

  const summary = summarizeSkills(skillGroups);
  const visibleGroups = filterSkillGroups(skillGroups, activeFilter, appliedOnly);
  const categoryTabs = buildCategoryTabs(skillGroups, appliedOnly, summary);
  const activeSelection = resolveSelectedSkill(visibleGroups, preferredSkillName);
  const selectedSkillName = activeSelection?.item.name || null;

  return (
    <section
      id="skills"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-base)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="02 / Technical Stack"
            title="Skills & Engineering Capabilities"
            subtitle="Filter by engineering domain or click any technology to inspect where it has been applied in real projects—separating proven stack from foundational familiarity."
          />

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setAppliedOnly((prev) => !prev)}
              aria-pressed={appliedOnly}
              className={cn(
                'inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors',
                appliedOnly
                  ? 'border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-glass)] text-[var(--text-muted)] hover:text-[var(--text-primary)]',
              )}
            >
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Project-Applied Only ({summary.verifiedCount})</span>
            </button>

            <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-[var(--border-strong)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-subtle)]">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--text-subtle)]"
                aria-hidden="true"
              />
              <span>Familiarity Only ({summary.familiarCount})</span>
            </span>
          </div>
        </div>

        <SkillsCategoryTabs
          tabs={categoryTabs}
          activeFilter={activeFilter}
          onSelect={setActiveFilter}
        />

        <div id="skills-grid-panel" className="mt-8 grid items-start gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {visibleGroups.length > 0 ? (
              visibleGroups.map((group) => (
                <SkillGroupCard
                  key={group.id}
                  group={group}
                  selectedSkillName={selectedSkillName}
                  onSelectSkill={setPreferredSkillName}
                />
              ))
            ) : (
              <div className="nova-card rounded-2xl p-6 text-center">
                <p className="text-sm text-[var(--text-muted)]">
                  No skills match the active filter combination.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter('all');
                    setAppliedOnly(false);
                  }}
                  className="mt-3 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-glass)] px-4 py-1.5 font-mono text-xs text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>

          <SkillEvidencePanel selection={activeSelection} />
        </div>
      </div>
    </section>
  );
}
