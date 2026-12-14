export const TIER_META = {
  verified: {
    badgeLabel: 'Project-Applied',
    pillActiveClass: 'border border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]',
    pillIdleClass:
      'border border-[var(--border-subtle)] bg-[var(--surface-glass)] text-[var(--text-primary)] hover:border-[var(--border-strong)]',
    badgeClass:
      'border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]',
  },
  familiar: {
    badgeLabel: 'Familiarity',
    pillActiveClass: 'border border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]',
    pillIdleClass:
      'border border-dashed border-[var(--border-strong)] bg-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]',
    badgeClass: 'border border-dashed border-[var(--border-strong)] text-[var(--text-muted)]',
  },
};

/** Single-pass summary of total, verified, and familiarity-level skills. */
export function summarizeSkills(skillGroups) {
  if (!Array.isArray(skillGroups) || skillGroups.length === 0) {
    return { totalCount: 0, verifiedCount: 0, familiarCount: 0 };
  }

  let totalCount = 0;
  let verifiedCount = 0;

  for (const group of skillGroups) {
    const items = Array.isArray(group.skills) ? group.skills : [];
    totalCount += items.length;
    for (const skill of items) {
      if (skill.tier === 'verified') {
        verifiedCount += 1;
      }
    }
  }

  return {
    totalCount,
    verifiedCount,
    familiarCount: totalCount - verifiedCount,
  };
}

/** Filter skill groups by selected domain id and project-applied toggle. */
export function filterSkillGroups(skillGroups, activeFilter, appliedOnly) {
  if (!Array.isArray(skillGroups) || skillGroups.length === 0) {
    return [];
  }

  const visible = [];
  for (const group of skillGroups) {
    if (activeFilter !== 'all' && group.id !== activeFilter) {
      continue;
    }

    const items = Array.isArray(group.skills) ? group.skills : [];
    const filteredItems = appliedOnly
      ? items.filter((skill) => skill.tier === 'verified')
      : items;

    if (filteredItems.length > 0) {
      visible.push({
        ...group,
        totalInGroup: items.length,
        skills: filteredItems,
      });
    }
  }

  return visible;
}

/** Build uniform category tab descriptors so all tabs share one render path. */
export function buildCategoryTabs(skillGroups, appliedOnly, summary) {
  const allCount = appliedOnly ? summary.verifiedCount : summary.totalCount;
  const tabs = [{ id: 'all', label: `All Stack (${allCount})`, iconId: 'all' }];

  if (!Array.isArray(skillGroups)) {
    return tabs;
  }

  for (const group of skillGroups) {
    tabs.push({
      id: group.id,
      label: group.shortLabel || group.title,
      iconId: group.id,
    });
  }

  return tabs;
}

/**
 * Derive the inspected skill strictly from currently visible groups so filtering
 * never leaves the evidence panel pointing at a hidden skill.
 */
export function resolveSelectedSkill(visibleGroups, preferredSkillName) {
  if (!Array.isArray(visibleGroups) || visibleGroups.length === 0) {
    return null;
  }

  if (preferredSkillName) {
    for (const group of visibleGroups) {
      const match = group.skills.find((skill) => skill.name === preferredSkillName);
      if (match) {
        return {
          groupId: group.id,
          groupTitle: group.title,
          groupEvidence: group.evidence,
          item: match,
        };
      }
    }
  }

  const fallbackGroup = visibleGroups[0];
  return {
    groupId: fallbackGroup.id,
    groupTitle: fallbackGroup.title,
    groupEvidence: fallbackGroup.evidence,
    item: fallbackGroup.skills[0],
  };
}
