import { ArrowRight, Cpu, Database, Lock, ShieldCheck, Workflow } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../../lib/utils.js';

const SYSTEM_TRACKS = [
  {
    id: 'nova',
    tabLabel: 'N.O.V.A v2.0',
    tag: 'Local-First Desktop AI',
    title: '5-Layer Bounded Multi-Agent Orchestrator',
    pipeline: ['IntentClassifier', 'TaskPlanner (1–4)', 'Specialist Agents', 'ResponseSynthesizer'],
    runtime: 'Ollama 127.0.0.1:11434 · Qwen3.5 4B & Qwen3-VL 8B · faster-whisper + Piper',
    trustBoundary: 'Single-use captureId tokens, WM_CLOSE app verification, DPAPI safeStorage vault',
    verifiedResult: 'v2.0.0 shipped with Windows installers, Vitest suite & live web portal',
    icon: Cpu,
  },
  {
    id: 'jarvis',
    tabLabel: 'JARVIS Canvas',
    tag: '2nd Place · IEEE 2026',
    title: 'Patch-Based Human-in-the-Loop State Engine',
    pipeline: ['Context Adapter', 'FastAPI Agent Core', 'Ghost Patch Diff', 'Version DAG Commit'],
    runtime: 'Electron · JavaScript/TS Domain Core · Python FastAPI + Pydantic',
    trustBoundary: 'Single-use ApprovalToken bound to revision; non-destructive SHA-256 rollback',
    verifiedResult: '2nd Place UI/UX Track (Syntax Syndicate) · 80 passing Vitest & Pytest tests',
    icon: Workflow,
  },
  {
    id: 'healthbridge',
    tabLabel: 'HealthBridge AI',
    tag: 'Finalist · Smart VIT ’26',
    title: 'Distance-Gated Medical RAG & Safety Pipeline',
    pipeline: ['Emergency Pre-Check', 'Gemini Embeddings', 'ChromaDB (d ≤ 0.70)', 'Post Safety Filter'],
    runtime: 'Python · Gemini Embedding 001 · ChromaDB Persistent Vector Store',
    trustBoundary: 'Abstains above 0.70 semantic distance; blocks diagnostic or prescriptive outputs',
    verifiedResult: 'Grand Finale Finalist (Team The Mavericks) · English core + 5-lang plan',
    icon: Database,
  },
];

export function SystemPipelineExplorer() {
  const [activeId, setActiveId] = useState('nova');
  const active = SYSTEM_TRACKS.find((t) => t.id === activeId) || SYSTEM_TRACKS[0];
  const ActiveIcon = active.icon;

  return (
    <div className="nova-card overflow-hidden rounded-3xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--surface-glass)] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
          </div>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            Systems Architecture Explorer
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--accent)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          {active.tag}
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Featured system architectures"
        className="flex flex-wrap gap-1.5 border-b border-[var(--border-subtle)] px-5 py-3"
      >
        {SYSTEM_TRACKS.map((track) => {
          const isSelected = track.id === activeId;
          return (
            <button
              key={track.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(track.id)}
              className={cn(
                'rounded-full px-3.5 py-1.5 text-xs font-medium transition-all',
                isSelected
                  ? 'bg-[var(--accent-soft)] text-[var(--accent)] ring-1 ring-[var(--accent-border)]'
                  : 'text-[var(--text-muted)] hover:bg-[var(--surface-glass)] hover:text-[var(--text-primary)]',
              )}
            >
              {track.tabLabel}
            </button>
          );
        })}
      </div>

      <div className="space-y-4 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] text-[var(--accent)]">
            <ActiveIcon className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="nova-micro-label text-[var(--text-subtle)]">Execution Blueprint</p>
            <h3 className="mt-1 font-display text-base font-semibold text-[var(--text-primary)]">
              {active.title}
            </h3>
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-3.5">
          <span className="nova-micro-label text-[var(--text-subtle)]">Execution Flow</span>
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            {active.pipeline.map((step, idx) => (
              <div key={step} className="flex items-center gap-1.5">
                <span className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-glass)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                  {step}
                </span>
                {idx < active.pipeline.length - 1 ? (
                  <ArrowRight className="h-3 w-3 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                ) : null}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-3">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-3.5">
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text-muted)] uppercase">
              <Lock className="h-3 w-3 text-[var(--text-muted)]" aria-hidden="true" />
              <span>Runtime &amp; Stack</span>
            </div>
            <p className="mt-1.5 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
              {active.runtime}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-3.5">
            <div className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>Trust &amp; Safety Boundary</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
              {active.trustBoundary}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3.5">
          <span className="text-xs text-[var(--text-muted)]">{active.verifiedResult}</span>
          <a
            href="#projects"
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] transition-opacity hover:opacity-80"
          >
            <span>Inspect Case Studies</span>
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
