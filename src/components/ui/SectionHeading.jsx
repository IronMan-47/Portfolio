import { cn } from '../../lib/utils.js';

export function SectionHeading({ index, title, subtitle, className = '' }) {
  return (
    <div className={cn('max-w-3xl', className)}>
      <div className="mb-3.5 flex items-center gap-2.5">
        <span
          className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
          aria-hidden="true"
        />
        <span className="nova-micro-label text-[var(--text-muted)]">{index}</span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-[-0.04em] text-[var(--text-primary)] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
