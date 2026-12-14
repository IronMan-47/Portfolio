import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  Award,
  Code2,
  GraduationCap,
  Mail,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../../data/profile.js';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons.jsx';

export function Hero({ profile = PROFILE }) {
  return (
    <section
      id="home"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-base)] px-3 pt-20 pb-10 sm:px-6 sm:pt-24 sm:pb-14 lg:px-8"
    >
      <div className="nova-hero-surface relative mx-auto flex min-h-[82svh] max-w-6xl flex-col justify-between overflow-hidden rounded-[2rem] border px-6 py-9 sm:rounded-[2.5rem] sm:px-12 sm:py-12 lg:px-14 lg:py-14">
        {/* Dark Mode Atmospheric Curved Mesh Backdrop */}
        <div
          className="hero-dark-waves pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full opacity-45 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(168, 85, 32, 0.42) 0%, rgba(120, 53, 15, 0.14) 55%, transparent 75%)',
            }}
          />
          <div
            className="absolute -top-20 right-[-8%] h-[520px] w-[520px] rounded-full opacity-45 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(109, 40, 217, 0.36) 0%, rgba(76, 29, 149, 0.14) 55%, transparent 75%)',
            }}
          />
          <div
            className="absolute -bottom-28 left-[-6%] h-[460px] w-[540px] rounded-full opacity-55 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(13, 148, 136, 0.45) 0%, rgba(16, 185, 129, 0.14) 55%, transparent 75%)',
            }}
          />

          <svg
            viewBox="0 0 1440 820"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="heroWaveAmber" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#9A4E1C" stopOpacity="0.32" />
                <stop offset="55%" stopColor="#5B21B6" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.04" />
              </linearGradient>
              <linearGradient id="heroWaveViolet" x1="100%" y1="0%" x2="10%" y2="100%">
                <stop offset="0%" stopColor="#6D28D9" stopOpacity="0.34" />
                <stop offset="55%" stopColor="#31105E" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.08" />
              </linearGradient>
              <linearGradient id="heroWaveTeal" x1="0%" y1="100%" x2="80%" y2="20%">
                <stop offset="0%" stopColor="#0F766E" stopOpacity="0.48" />
                <stop offset="48%" stopColor="#115E59" stopOpacity="0.26" />
                <stop offset="100%" stopColor="#042F2E" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            <path
              d="M0,210 C280,185 490,340 810,295 C1090,255 1280,120 1440,85 L1440,0 L0,0 Z"
              fill="url(#heroWaveAmber)"
            />
            <path
              d="M0,455 C260,360 520,255 830,335 C1110,405 1280,290 1440,195 L1440,820 L0,820 Z"
              fill="url(#heroWaveViolet)"
            />
            <path
              d="M0,445 C290,320 510,515 785,685 C965,795 1190,820 1440,820 L0,820 Z"
              fill="url(#heroWaveTeal)"
            />
            <path
              d="M0,445 C290,320 510,515 785,685 C965,795 1190,820 1440,820"
              fill="none"
              stroke="rgba(52, 211, 153, 0.14)"
              strokeWidth="1.2"
            />
          </svg>
        </div>

        {/* Light Mode Atmospheric Daylight Mesh Backdrop */}
        <div
          className="hero-light-waves pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div
            className="absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full opacity-70 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(253, 230, 138, 0.45) 0%, rgba(254, 243, 199, 0.18) 55%, transparent 75%)',
            }}
          />
          <div
            className="absolute -top-20 right-[-8%] h-[520px] w-[520px] rounded-full opacity-65 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(196, 181, 253, 0.42) 0%, rgba(221, 214, 254, 0.2) 55%, transparent 75%)',
            }}
          />
          <div
            className="absolute -bottom-28 left-[-6%] h-[460px] w-[540px] rounded-full opacity-65 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(110, 231, 183, 0.45) 0%, rgba(167, 243, 208, 0.2) 55%, transparent 75%)',
            }}
          />

          <svg
            viewBox="0 0 1440 820"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="heroLightWaveSand" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.34" />
                <stop offset="55%" stopColor="#E9D5FF" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient id="heroLightWaveLavender" x1="100%" y1="0%" x2="10%" y2="100%">
                <stop offset="0%" stopColor="#DDD6FE" stopOpacity="0.46" />
                <stop offset="55%" stopColor="#E4E4E7" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.08" />
              </linearGradient>
              <linearGradient id="heroLightWaveMint" x1="0%" y1="100%" x2="80%" y2="20%">
                <stop offset="0%" stopColor="#A7F3D0" stopOpacity="0.52" />
                <stop offset="48%" stopColor="#D1FAE5" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#F4F4F5" stopOpacity="0.04" />
              </linearGradient>
            </defs>

            <path
              d="M0,210 C280,185 490,340 810,295 C1090,255 1280,120 1440,85 L1440,0 L0,0 Z"
              fill="url(#heroLightWaveSand)"
            />
            <path
              d="M0,455 C260,360 520,255 830,335 C1110,405 1280,290 1440,195 L1440,820 L0,820 Z"
              fill="url(#heroLightWaveLavender)"
            />
            <path
              d="M0,445 C290,320 510,515 785,685 C965,795 1190,820 1440,820 L0,820 Z"
              fill="url(#heroLightWaveMint)"
            />
            <path
              d="M0,445 C290,320 510,515 785,685 C965,795 1190,820 1440,820"
              fill="none"
              stroke="rgba(5, 150, 105, 0.22)"
              strokeWidth="1.4"
            />
          </svg>
        </div>

        {/* Subtle Oversized Background Watermark */}
        <div
          className="pointer-events-none absolute inset-x-0 top-[44%] flex -translate-y-1/2 items-center justify-center overflow-hidden"
          aria-hidden="true"
        >
          <span
            className="font-display text-[13vw] font-bold tracking-[-0.05em] select-none sm:text-[120px] lg:text-[165px]"
            style={{ color: 'var(--hero-watermark)' }}
          >
            SYSTEMS
          </span>
        </div>

        {/* Top Bar Inside Hero Frame */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <div className="nova-glass-pill inline-flex items-center gap-2.5 rounded-2xl px-3.5 py-1.5 sm:rounded-full">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            <span className="nova-micro-label leading-snug text-[var(--text-secondary)]">
              {profile.status}
            </span>
          </div>

          <span className="font-mono text-xs text-[var(--text-muted)]">
            {profile.identity}
          </span>
        </div>

        {/* Main Hero Foreground */}
        <div className="relative z-10 mt-10 grid items-end gap-10 lg:mt-14 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-7">
            <p className="font-display text-lg font-medium tracking-[-0.02em] text-[var(--text-secondary)] sm:text-xl">
              {profile.greeting}
            </p>

            <h1 className="max-w-[16ch] font-display text-[clamp(2rem,6vw,4.15rem)] leading-[1.03] font-semibold tracking-[-0.05em] text-[var(--text-primary)]">
              Building Intelligent Systems.{' '}
              <span className="text-[var(--text-muted)]">Engineering Practical Solutions.</span>
            </h1>

            <p className="max-w-[54ch] text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {profile.introduction}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-3 rounded-full bg-[var(--solid-bg)] py-2 pr-2 pl-5 text-sm font-semibold text-[var(--solid-text)] transition-opacity hover:opacity-90"
              >
                <span>View Projects</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--solid-icon-bg)] text-[var(--solid-icon-text)]">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>

              <a
                href={profile.links.resume}
                download="Adit_Prasad_Resume.pdf"
                className="nova-glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)]"
              >
                <ArrowDownToLine className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-3">
              <a
                href={`mailto:${profile.links.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-medium text-[var(--accent)] transition-opacity hover:opacity-85"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>

              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="nova-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3 text-[var(--text-muted)]" aria-hidden="true" />
              </a>

              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="nova-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3 w-3 text-[var(--text-muted)]" aria-hidden="true" />
              </a>

              <a
                href={profile.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="nova-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Code2 className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>LeetCode</span>
              </a>

              <a
                href={profile.links.codeforces}
                target="_blank"
                rel="noopener noreferrer"
                className="nova-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                <Terminal className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Codeforces</span>
              </a>
            </div>
          </div>

          {/* Bottom-Right Compact Glass Highlight Cards */}
          <div className="flex flex-col gap-3.5 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end">
            <div className="nova-card w-full max-w-[320px] rounded-2xl p-5">
              <div className="flex items-start justify-between">
                <span className="font-display text-3xl font-semibold tracking-[-0.04em] text-[var(--text-primary)]">
                  9.2<span className="text-lg text-[var(--text-muted)]"> / 10</span>
                </span>
                <GraduationCap className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                B.Tech Computer Science &amp; Engineering at VIT Bhopal (2025–2029) with core systems and ML coursework.
              </p>
            </div>

            <div className="nova-card w-full max-w-[320px] rounded-2xl p-5">
              <div className="flex items-start justify-between">
                <span className="font-display text-2xl font-semibold tracking-[-0.04em] text-[var(--text-primary)]">
                  N.O.V.A v2.0
                </span>
                <Award className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                Shipped local-first AI assistant · 2nd Place IEEE Hackathon ’26 · Smart VIT ’26 Grand Finalist.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
