import { cn } from '../../lib/utils.js';
import { SkillDomainIcon } from './SkillDomainIcon.jsx';
import { TIER_META } from './skillsConfig.js';

function SkillPill({ skill, isSelected, onSelect }) {
  const tierConfig = TIER_META[skill.tier] || TIER_META.verified;

  return (
    <button
      type="button"
      onClick={() => onSelect(skill.name)}
      aria-pressed={isSelected}
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-all',
        isSelected ? tierConfig.pillActiveClass : tierConfig.pillIdleClass,
      )}
    >
      <span>{skill.name}</span>
      {skill.tier === 'familiar' ? (
        <span className="text-[10px] tracking-[0.06em] text-[var(--text-subtle)] uppercase">
          Familiar
        </span>
      ) : null}
    </button>
  );
}

/** Single engineering domain card displaying categorized skills. */
export function SkillGroupCard({ group, selectedSkillName, onSelectSkill }) {
  const countLabel =
    group.totalInGroup && group.skills.length !== group.totalInGroup
      ? `${group.skills.length} / ${group.totalInGroup} items`
      : `${group.skills.length} items`;

  return (
    <div className="nova-card rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] text-[var(--accent)]">
            <SkillDomainIcon domainId={group.id} className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-display text-base font-semibold text-[var(--text-primary)] sm:text-lg">
              {group.title}
            </h3>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">{group.proficiencyNote}</p>
          </div>
        </div>
        <span className="font-mono text-[11px] text-[var(--text-subtle)]">{countLabel}</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <SkillPill
            key={skill.name}
            skill={skill}
            isSelected={selectedSkillName === skill.name}
            onSelect={onSelectSkill}
          />
        ))}
      </div>
    </div>
  );
}
