import { ArrowRight, ArrowUpRight, Lock, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { FEATURED_PROJECTS } from '../../data/projects.js';
import { GitHubIcon } from '../ui/BrandIcons.jsx';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { TechBadge } from '../ui/TechBadge.jsx';
import { ProjectModal } from './ProjectModal.jsx';
import { ProjectVisualPreview } from './ProjectVisualPreview.jsx';

export function Projects({ projects = FEATURED_PROJECTS }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [novaShotIndex, setNovaShotIndex] = useState(0);

  const flagshipProject = projects[0];
  const secondaryProjects = projects.slice(1, 3);
  const mlProjects = projects.slice(3);

  const novaShots = flagshipProject.screenshots || [];
  const activeNovaShot = novaShots[novaShotIndex];

  return (
    <section
      id="projects"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="03 / Engineering Case Studies"
          title="Selected Projects"
          subtitle="Five systems ordered by technical depth—each structured around the engineering problem, architectural design, key trade-offs, and verified outcomes."
        />

        {/* 01 — Flagship Featured Product Showcase: N.O.V.A v2.0 */}
        <article className="nova-card mt-12 overflow-hidden rounded-3xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--surface-glass)] px-6 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
              </div>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                01 · N.O.V.A Desktop — Electron + React + Three.js + Ollama
              </span>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-0.5 font-mono text-[10.5px] font-medium text-[var(--accent)]">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Flagship · {flagshipProject.statusBadge}
            </span>
          </div>

          <div className="grid items-start gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <p className="nova-micro-label text-[var(--text-muted)]">
                {flagshipProject.category}
              </p>

              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--text-primary)] sm:text-3xl">
                {flagshipProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                {flagshipProject.tagline}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4">
                {flagshipProject.metricsHighlights.map((metric) => (
                  <div key={metric.label}>
                    <dt className="nova-micro-label text-[var(--text-subtle)]">{metric.label}</dt>
                    <dd className="mt-1 font-mono text-xs font-semibold text-[var(--text-primary)]">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 space-y-2 text-xs leading-relaxed text-[var(--text-muted)]">
                <p>
                  <span className="font-mono font-semibold text-[var(--text-primary)] uppercase">
                    Problem:{' '}
                  </span>
                  {flagshipProject.problem}
                </p>
                <p>
                  <span className="font-mono font-semibold text-[var(--accent)] uppercase">
                    Result:{' '}
                  </span>
                  {flagshipProject.results}
                </p>
              </div>

              <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-xs leading-relaxed text-[var(--text-muted)]">
                {flagshipProject.implementation.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {flagshipProject.technologies.slice(0, 6).map((tech) => (
                  <TechBadge key={tech} label={tech} />
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(flagshipProject)}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--solid-bg)] px-4 py-2 text-xs font-semibold text-[var(--solid-text)] transition-opacity hover:opacity-90"
                >
                  <span>Full 8-Part Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                {flagshipProject.repoUrl ? (
                  <a
                    href={flagshipProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nova-glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3 w-3 text-[var(--text-subtle)]" aria-hidden="true" />
                  </a>
                ) : null}

                {flagshipProject.liveUrl ? (
                  <a
                    href={flagshipProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2 text-xs font-medium text-[var(--accent)] transition-opacity hover:opacity-85"
                  >
                    <span>Live Site</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#060608] p-1.5">
                {activeNovaShot ? (
                  <img
                    src={activeNovaShot.src}
                    alt={activeNovaShot.alt}
                    className="aspect-video w-full rounded-xl object-cover object-top"
                    loading="eager"
                  />
                ) : null}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <p className="text-xs text-[var(--text-muted)]">{activeNovaShot?.caption}</p>
                <span className="font-mono text-xs text-[var(--text-subtle)]">
                  0{novaShotIndex + 1} / 0{novaShots.length}
                </span>
              </div>

              {novaShots.length > 1 ? (
                <div className="mt-3 grid grid-cols-4 gap-2.5">
                  {novaShots.map((shot, idx) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setNovaShotIndex(idx)}
                      aria-label={`Preview ${shot.caption}`}
                      className={`overflow-hidden rounded-xl border bg-[#060608] p-1 text-left transition-all ${
                        idx === novaShotIndex
                          ? 'border-[var(--accent)] ring-1 ring-[var(--accent-border)]'
                          : 'border-[var(--border-subtle)] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        className="aspect-video w-full rounded-lg object-cover object-top"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </article>

        {/* 02 & 03 — High-Priority Asymmetric Cards */}
        <div className="mt-8 space-y-6">
          {secondaryProjects.map((project, idx) => {
            const projectNumber = `0${idx + 2}`;
            const reverseOnDesktop = idx % 2 === 1;

            return (
              <article key={project.id} className="nova-card rounded-3xl p-6 sm:p-8">
                <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
                  <div className={`lg:col-span-6 ${reverseOnDesktop ? 'lg:order-2' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                      <span className="font-mono text-xs font-semibold text-[var(--text-subtle)]">
                        {projectNumber} · {project.category}
                      </span>
                      {project.achievementBadge ? (
                        <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-0.5 font-mono text-[10.5px] font-medium text-[var(--accent)]">
                          {project.achievementBadge}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--text-primary)]">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                      {project.tagline}
                    </p>

                    <div className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4 text-xs leading-relaxed text-[var(--text-muted)]">
                      <p>
                        <span className="font-mono font-semibold text-[var(--text-primary)] uppercase">
                          Problem:{' '}
                        </span>
                        {project.problem}
                      </p>
                      <p>
                        <span className="font-mono font-semibold text-[var(--accent)] uppercase">
                          Outcome:{' '}
                        </span>
                        {project.results}
                      </p>
                    </div>

                    <ul className="mt-4 space-y-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                      {project.implementation.slice(0, 2).map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <TechBadge key={tech} label={tech} />
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--solid-bg)] px-4 py-2 text-xs font-semibold text-[var(--solid-text)] transition-opacity hover:opacity-90"
                      >
                        <span>Full 8-Part Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="nova-glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                          <ArrowUpRight className="h-3 w-3 text-[var(--text-subtle)]" aria-hidden="true" />
                        </a>
                      ) : null}

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-2 text-xs font-medium text-[var(--accent)] transition-opacity hover:opacity-85"
                        >
                          <span>Live Prototype</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <div className={`lg:col-span-6 ${reverseOnDesktop ? 'lg:order-1' : ''}`}>
                    <ProjectVisualPreview visualType={project.visualType} />
                    {project.team ? (
                      <div className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] text-[var(--text-subtle)]">
                        <span>{project.team}</span>
                        <span>{project.statusBadge}</span>
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* 04 & 05 — Computer Vision & ML Studies */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {mlProjects.map((project, idx) => {
            const projectNumber = `0${idx + 4}`;

            return (
              <article
                key={project.id}
                className="nova-card flex flex-col justify-between rounded-3xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                    <span className="font-mono text-xs font-semibold text-[var(--text-subtle)]">
                      {projectNumber} · {project.category}
                    </span>
                    <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-glass)] px-2.5 py-0.5 font-mono text-[10.5px] text-[var(--text-muted)]">
                      {project.statusBadge}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {project.tagline}
                  </p>

                  <div className="mt-4 space-y-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    <p>
                      <span className="font-mono font-semibold text-[var(--text-primary)] uppercase">
                        Problem:{' '}
                      </span>
                      {project.problem}
                    </p>
                    <p>
                      <span className="font-mono font-semibold text-[var(--accent)] uppercase">
                        Trade-off:{' '}
                      </span>
                      {project.decisions[0]}
                    </p>
                  </div>

                  <div className="mt-5">
                    <ProjectVisualPreview visualType={project.visualType} />
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <TechBadge key={tech} label={tech} variant="subtle" />
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--solid-bg)] px-4 py-2 text-xs font-semibold text-[var(--solid-text)] transition-opacity hover:opacity-90"
                  >
                    <span>Full 8-Part Case Study</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nova-glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3 w-3 text-[var(--text-subtle)]" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-subtle)]">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      <span>Repo Link Pending</span>
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        key={selectedProject?.id ?? 'closed'}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
