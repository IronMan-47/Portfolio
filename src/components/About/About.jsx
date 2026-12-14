import { Award, BookOpen, GraduationCap } from 'lucide-react';
import { PROFILE } from '../../data/profile.js';
import { SectionHeading } from '../ui/SectionHeading.jsx';
import { TechBadge } from '../ui/TechBadge.jsx';

export function About({ profile = PROFILE }) {
  return (
    <section
      id="about"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="01 / About"
          title="Engineering Foundations & Background"
          subtitle="Combining computer science fundamentals with practical AI systems architecture."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {profile.about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              {profile.about.approach.map((item, idx) => (
                <div key={item.label} className="nova-card rounded-2xl p-4">
                  <span className="nova-micro-label text-[var(--accent)]">
                    0{idx + 1} · Principle
                  </span>
                  <h3 className="mt-2 font-display text-sm font-semibold text-[var(--text-primary)]">
                    {item.label}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div className="nova-card rounded-3xl p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="nova-micro-label text-[var(--accent)]">Education</span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[var(--text-primary)]">
                    {profile.education.institution}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)]">{profile.education.degree}</p>
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4">
                <div>
                  <dt className="nova-micro-label text-[var(--text-subtle)]">Period</dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)]">
                    {profile.education.period}
                  </dd>
                </div>
                <div>
                  <dt className="nova-micro-label text-[var(--text-subtle)]">CGPA</dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-[var(--accent)]">
                    {profile.education.cgpa}
                  </dd>
                </div>
              </dl>

              <div className="mt-5">
                <div className="mb-2.5 flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
                  <BookOpen className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Relevant Coursework</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {profile.education.coursework.map((course) => (
                    <TechBadge key={course} label={course} variant="subtle" />
                  ))}
                </div>
              </div>
            </div>

            <div className="nova-card rounded-2xl p-5">
              <div className="mb-3 flex items-center gap-2 nova-micro-label text-[var(--accent)]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Certifications &amp; Workshops</span>
              </div>
              <ul className="space-y-2.5">
                {profile.certifications.map((cert) => (
                  <li
                    key={cert.title}
                    className="flex flex-col justify-between gap-1 border-l-2 border-[var(--border-strong)] pl-3 text-xs sm:flex-row sm:items-baseline"
                  >
                    <span className="font-medium text-[var(--text-primary)]">{cert.title}</span>
                    <span className="shrink-0 font-mono text-[11px] whitespace-nowrap text-[var(--text-subtle)]">
                      {cert.issuer}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
