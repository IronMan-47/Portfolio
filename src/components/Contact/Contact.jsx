import { ArrowDownToLine, ArrowUpRight, Check, Code2, Copy, Mail, Terminal } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../../data/profile.js';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons.jsx';
import { SectionHeading } from '../ui/SectionHeading.jsx';

export function Contact({ profile = PROFILE }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="bg-[var(--bg-base)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="nova-card relative overflow-hidden rounded-3xl p-7 sm:p-10 lg:p-12">
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#34D399]/[0.08] blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <SectionHeading
                index="05 / Contact"
                title={profile.contactHeadline}
                subtitle="Seeking AI/ML, software engineering, or backend internships where I can contribute to grounded systems, APIs, and production-quality software."
              />

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${profile.links.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--solid-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--solid-text)] transition-opacity hover:opacity-90"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="nova-glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span className="text-[var(--accent)]">Copied {profile.links.email}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span>{profile.links.email}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-4 transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                    <LinkedInIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">LinkedIn</p>
                    <p className="font-mono text-[11px] text-[var(--text-subtle)]">Connect</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[var(--text-subtle)] transition-colors group-hover:text-[var(--text-primary)]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-4 transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                    <GitHubIcon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">GitHub</p>
                    <p className="font-mono text-[11px] text-[var(--text-subtle)]">@IronMan-47</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[var(--text-subtle)] transition-colors group-hover:text-[var(--text-primary)]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profile.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-4 transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                    <Code2 className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">LeetCode</p>
                    <p className="font-mono text-[11px] text-[var(--text-subtle)]">Adit_Prasad</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[var(--text-subtle)] transition-colors group-hover:text-[var(--text-primary)]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profile.links.codeforces}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-4 transition-colors hover:border-[var(--border-strong)]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                    <Terminal className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">Codeforces</p>
                    <p className="font-mono text-[11px] text-[var(--text-subtle)]">aditprasad04</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[var(--text-subtle)] transition-colors group-hover:text-[var(--text-primary)]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profile.links.resume}
                download="Adit_Prasad_Resume.pdf"
                className="group flex items-center justify-between rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 transition-opacity hover:opacity-90 sm:col-span-2"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                    <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      Download Resume
                    </p>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      Adit_Prasad_Resume.pdf
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs font-medium text-[var(--accent)]">PDF</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
