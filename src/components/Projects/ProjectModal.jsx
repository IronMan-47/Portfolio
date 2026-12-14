import { ArrowUpRight, Check, Clock, Lock, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { GitHubIcon } from '../ui/BrandIcons.jsx';
import { TechBadge } from '../ui/TechBadge.jsx';
import { ProjectVisualPreview } from './ProjectVisualPreview.jsx';

export function ProjectModal({ project, onClose }) {
  const [activeShot, setActiveShot] = useState(0);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    const prevFocused = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (prevFocused && typeof prevFocused.focus === 'function') {
        prevFocused.focus();
      }
    };
  }, [project, onClose]);

  if (!project) return null;

  const screenshots = project.screenshots || [];
  const currentShot = screenshots[activeShot];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 backdrop-blur-md sm:p-6"
      style={{ backgroundColor: 'var(--modal-backdrop)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`modal-title-${project.id}`}
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="nova-micro-label text-[var(--text-muted)]">{project.category}</span>
              <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--accent)]">
                {project.statusBadge}
              </span>
              {project.achievementBadge ? (
                <span className="rounded-full border border-[var(--border-strong)] bg-[var(--surface-glass)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-primary)]">
                  {project.achievementBadge}
                </span>
              ) : null}
            </div>

            <h3
              id={`modal-title-${project.id}`}
              className="mt-3 font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--text-primary)] sm:text-3xl"
            >
              {project.title}
            </h3>
            {project.team ? (
              <p className="mt-1.5 font-mono text-xs text-[var(--text-subtle)]">{project.team}</p>
            ) : null}
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface-glass)] p-2 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
            aria-label="Close case study"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-7 space-y-7">
          {screenshots.length > 0 && currentShot ? (
            <div className="space-y-3">
              <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#060608] p-1.5">
                <img
                  src={currentShot.src}
                  alt={currentShot.alt}
                  className="aspect-video w-full rounded-xl object-cover object-top"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[var(--text-muted)]">{currentShot.caption}</p>
                {screenshots.length > 1 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => setActiveShot(idx)}
                        className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                          idx === activeShot
                            ? 'bg-[var(--accent-soft)] text-[var(--accent)] ring-1 ring-[var(--accent-border)]'
                            : 'border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          ) : (
            <ProjectVisualPreview visualType={project.visualType} />
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-4">
              <h4 className="nova-micro-label text-[var(--accent)]">01 · Problem</h4>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {project.problem}
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-4">
              <h4 className="nova-micro-label text-[var(--text-secondary)]">02 · Objective</h4>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                {project.objective}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-5">
            <h4 className="nova-micro-label text-[var(--text-primary)]">
              03 · System Architecture
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
              {project.architecture.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-5">
            <h4 className="nova-micro-label text-[var(--accent)]">
              04 · Technical Implementation (My Contribution)
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--text-primary)]">
              {project.implementation.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-5">
              <h4 className="nova-micro-label text-[var(--text-primary)]">
                05 · Engineering Challenges
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {project.challenges.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-subtle)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-5">
              <h4 className="nova-micro-label text-[var(--text-primary)]">
                06 · Decisions &amp; Trade-offs
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {project.decisions.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-5">
            <h4 className="nova-micro-label text-[var(--accent)]">07 · Results &amp; Status</h4>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
              {project.results}
            </p>
          </div>

          {project.implementedVsPlanned ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4">
                <div className="flex items-center gap-2 nova-micro-label text-[var(--accent)]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Implemented Scope</span>
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {project.implementedVsPlanned.implemented.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-4">
                <div className="flex items-center gap-2 nova-micro-label text-[var(--text-muted)]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Planned Scope</span>
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  {project.implementedVsPlanned.planned.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <TechBadge key={tech} label={tech} />
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
            <div className="flex flex-wrap items-center gap-4">
              <span className="nova-micro-label text-[var(--text-subtle)]">08 · Links</span>
              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nova-glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>View Repository</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-3.5 py-1.5 text-xs text-[var(--text-subtle)]">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{project.repoNote || 'Repository pending public upload'}</span>
                </span>
              )}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--solid-bg)] px-4 py-2 text-xs font-semibold text-[var(--solid-text)] transition-opacity hover:opacity-90"
                >
                  <span>{project.liveLabel || 'Live Demo'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="font-mono text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
            >
              Close [ESC]
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
