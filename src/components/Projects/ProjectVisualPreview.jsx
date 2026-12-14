export function ProjectVisualPreview({ visualType }) {
  if (visualType === 'jarvis-canvas') {
    return (
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4 sm:p-5">
        <div className="mb-3.5 flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
          <span className="nova-micro-label text-[var(--text-muted)]">
            Ghost Patch Protocol · Human-in-the-Loop
          </span>
          <span className="nova-micro-label text-[var(--accent)]">DAG · SHA-256</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--surface-glass)] p-3.5">
            <span className="nova-micro-label text-[var(--accent)]">Structured Proposal</span>
            <pre className="mt-2 overflow-x-auto font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
{`{
  "op": "update_node",
  "target": "cta_primary",
  "token": "single_use"
}`}
            </pre>
            <div className="mt-3 flex gap-2 font-mono text-[10px] uppercase">
              <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[var(--accent)]">
                Accept
              </span>
              <span className="rounded-full border border-[var(--border-strong)] bg-[var(--surface-glass)] px-2.5 py-0.5 text-[var(--text-secondary)]">
                Modify
              </span>
              <span className="rounded-full border border-[var(--border-subtle)] px-2.5 py-0.5 text-[var(--text-muted)]">
                Reject
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-3.5">
            <span className="nova-micro-label text-[var(--text-muted)]">
              Immutable Version Graph
            </span>
            <div className="my-4 flex items-center justify-between gap-2 font-mono text-[11px] uppercase">
              <span className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[var(--text-muted)]">
                V0
              </span>
              <span className="h-px flex-1 bg-[var(--border-strong)]" />
              <span className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-glass)] px-2.5 py-1 text-[var(--text-primary)]">
                V1
              </span>
              <span className="h-px flex-1 bg-[var(--accent-border)]" />
              <span className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-1 text-[var(--accent)]">
                HEAD
              </span>
            </div>
            <p className="text-[11px] leading-relaxed text-[var(--text-subtle)]">
              Non-destructive rollback appends a restoration node without rewriting branch history.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (visualType === 'healthbridge-rag') {
    return (
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4 sm:p-5">
        <div className="mb-3.5 flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
          <span className="nova-micro-label text-[var(--text-muted)]">
            RAG &amp; Safety Guardrail Architecture
          </span>
          <span className="nova-micro-label text-[var(--accent)]">d ≤ 0.70 Gate</span>
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] px-3.5 py-2.5 text-xs">
            <span className="font-medium text-[var(--text-primary)]">
              01 · Pre-Check &amp; Script Detection
            </span>
            <span className="nova-micro-label text-[var(--accent)]">Emergency Short-Circuit</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] px-3.5 py-2.5 text-xs">
            <span className="font-medium text-[var(--text-primary)]">
              02 · Gemini Embeddings + ChromaDB
            </span>
            <span className="nova-micro-label text-[var(--text-muted)]">Verified Health Corpus</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] px-3.5 py-2.5 text-xs">
            <span className="font-medium text-[var(--text-primary)]">
              03 · Post-Check Output Filter
            </span>
            <span className="nova-micro-label text-[var(--accent)]">Blocks Diagnosis / Rx</span>
          </div>
        </div>

        <p className="mt-3 text-[11px] leading-relaxed text-[var(--text-subtle)]">
          Implemented: English RAG core &amp; AI-layer prototypes · Planned: full 5-language support (EN, HI, BN, OR, TE).
        </p>
      </div>
    );
  }

  if (visualType === 'desert-segmentation') {
    return (
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4 sm:p-5">
        <div className="mb-3.5 flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
          <span className="nova-micro-label text-[var(--text-muted)]">
            PyTorch Dense Prediction Flow
          </span>
          <span className="nova-micro-label text-[var(--accent)]">540 × 960 px</span>
        </div>

        <div className="grid grid-cols-3 gap-2.5 text-[11px]">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-3">
            <span className="nova-micro-label text-[var(--text-subtle)]">01 Input</span>
            <p className="mt-2 font-display text-sm font-semibold text-[var(--text-primary)]">
              ~2,857
            </p>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">Synthetic Frames</p>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-3">
            <span className="nova-micro-label text-[var(--accent)]">02 Mapping</span>
            <p className="mt-2 font-display text-sm font-semibold text-[var(--text-primary)]">
              Pixel Masks
            </p>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">Class Index LUT</p>
          </div>
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-glass)] p-3">
            <span className="nova-micro-label text-[var(--text-muted)]">03 Eval</span>
            <p className="mt-2 font-display text-sm font-semibold text-[var(--text-primary)]">
              IoU Metrics
            </p>
            <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">Class &amp; Mean IoU</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-4 sm:p-5">
      <div className="mb-3.5 flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
        <span className="nova-micro-label text-[var(--text-muted)]">
          Data Leakage Ablation · 32,424 Records
        </span>
        <span className="nova-micro-label text-[var(--accent)]">Decision Tree</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/[0.06] p-3.5">
          <div className="flex items-baseline justify-between">
            <span className="nova-micro-label text-amber-600 dark:text-amber-300">
              Model 1 · Leakage
            </span>
            <span className="font-mono text-base font-semibold text-amber-700 dark:text-amber-200">
              ~98%
            </span>
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
            16 features incl. direct income, expenses &amp; savings — memorizes target rule derivation.
          </p>
        </div>

        <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-3.5">
          <div className="flex items-baseline justify-between">
            <span className="nova-micro-label text-[var(--accent)]">Model 2 · Realistic</span>
            <span className="font-mono text-base font-semibold text-[var(--text-primary)]">
              ~51%
            </span>
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
            12 indirect features (ratios, credit score, loan details) without target leakage.
          </p>
        </div>
      </div>
    </div>
  );
}
