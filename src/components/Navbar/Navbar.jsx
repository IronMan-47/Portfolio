import { ArrowDownToLine, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../../data/profile.js';
import { useScrolled } from '../../hooks/useScrolled.js';
import { useTheme } from '../../hooks/useTheme.js';
import { cn } from '../../lib/utils.js';
import { Monogram } from '../ui/Monogram.jsx';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({ profile = PROFILE }) {
  const scrolled = useScrolled(20);
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const sectionElements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean,
    );
    if (sectionElements.length === 0) return;

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const atBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40;
      if (atBottom) {
        setActiveId('contact');
        return;
      }

      const probeY = window.scrollY + Math.min(220, window.innerHeight * 0.3);
      let current = sectionElements[0].id;
      for (const el of sectionElements) {
        if (el.offsetTop <= probeY) {
          current = el.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 border-b backdrop-blur-xl transition-colors duration-200',
        scrolled || mobileOpen
          ? 'border-[var(--border-subtle)] bg-[var(--bg-nav)]'
          : 'border-transparent bg-[var(--bg-nav)]/70',
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          className="flex shrink-0 items-center gap-3 py-1 transition-opacity hover:opacity-90"
          aria-label="Adit Prasad — Home"
        >
          <Monogram size={32} />
          <div className="flex items-center gap-2.5">
            <span className="font-display whitespace-nowrap text-sm font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
              {profile.name}
            </span>
            <span className="hidden rounded-full border border-[var(--border-subtle)] bg-[var(--surface-glass)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)] sm:inline-flex">
              CSE &apos;29
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
                  isActive
                    ? 'bg-[var(--surface-glass-hover)] text-[var(--text-primary)] ring-1 ring-[var(--border-subtle)]'
                    : 'text-[var(--text-muted)] hover:bg-[var(--surface-glass)] hover:text-[var(--text-primary)]',
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={toggleTheme}
            className="nova-glass-pill inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <a
            href={profile.links.resume}
            download="Adit_Prasad_Resume.pdf"
            className="nova-glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium whitespace-nowrap text-[var(--text-primary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
          >
            <span>Resume</span>
            <ArrowDownToLine className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-2 text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 pb-6 pt-3 backdrop-blur-xl lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-[var(--surface-glass-hover)] text-[var(--text-primary)]'
                      : 'text-[var(--text-muted)] hover:bg-[var(--surface-glass)] hover:text-[var(--text-primary)]',
                  )}
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                  ) : null}
                </a>
              );
            })}
            <a
              href={profile.links.resume}
              download="Adit_Prasad_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[var(--solid-bg)] px-4 py-2.5 text-xs font-semibold text-[var(--solid-text)] transition-opacity hover:opacity-90"
            >
              <span>Download Resume (PDF)</span>
              <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
