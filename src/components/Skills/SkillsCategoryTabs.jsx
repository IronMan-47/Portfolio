import { cn } from '../../lib/utils.js';
import { SkillDomainIcon } from './SkillDomainIcon.jsx';

/** Accessible category tablist with keyboard arrow navigation. */
export function SkillsCategoryTabs({ tabs, activeFilter, onSelect }) {
  const handleKeyDown = (event, index) => {
    let nextIndex = null;

    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex === null) {
      return;
    }

    event.preventDefault();
    const nextTab = tabs[nextIndex];
    onSelect(nextTab.id);

    const nextElement = event.currentTarget.parentElement?.querySelector(
      `[data-tab-id="${nextTab.id}"]`,
    );
    nextElement?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label="Filter skills by engineering category"
      className="mt-8 flex flex-wrap items-center gap-2 border-b border-[var(--border-subtle)] pb-5"
    >
      {tabs.map((tab, index) => {
        const isSelected = activeFilter === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            data-tab-id={tab.id}
            aria-selected={isSelected}
            aria-controls="skills-grid-panel"
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onSelect(tab.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={cn(
              'inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium transition-all',
              isSelected
                ? 'bg-[var(--solid-bg)] text-[var(--solid-text)]'
                : 'border border-[var(--border-subtle)] bg-[var(--surface-glass)] text-[var(--text-muted)] hover:text-[var(--text-primary)]',
            )}
          >
            <SkillDomainIcon domainId={tab.iconId} className="h-3.5 w-3.5" />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
