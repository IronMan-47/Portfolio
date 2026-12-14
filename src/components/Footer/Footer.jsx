import { ArrowUp, Code2, Mail } from 'lucide-react';
import { PROFILE } from '../../data/profile.js';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons.jsx';
import { Monogram } from '../ui/Monogram.jsx';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ profile = PROFILE }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-base)] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-3.5">
          <Monogram size={30} />
          <div>
            <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
              {profile.name}
            </p>
            <p className="font-mono text-xs text-[var(--text-subtle)]">
              © {CURRENT_YEAR} Adit Prasad · React JS, Tailwind CSS &amp; Python FastAPI
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={`mailto:${profile.links.email}`}
            className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-2 text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            aria-label="Email Adit Prasad"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-2 text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            aria-label="GitHub"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-2 text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            aria-label="LinkedIn"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={profile.links.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-2 text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            aria-label="LeetCode"
          >
            <Code2 className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="nova-glass-pill ml-1 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)]"
            aria-label="Back to top"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
