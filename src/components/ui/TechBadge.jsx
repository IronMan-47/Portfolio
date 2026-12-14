import { cn } from '../../lib/utils.js';

export function TechBadge({ label, variant = 'default', className = '' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors',
        variant === 'default' &&
          'border border-[var(--border-subtle)] bg-[var(--surface-glass)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]',
        variant === 'accent' &&
          'border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]',
        variant === 'subtle' &&
          'border border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[var(--text-muted)]',
        className,
      )}
    >
      {label}
    </span>
  );
}
