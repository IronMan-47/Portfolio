import { SystemPipelineExplorer } from '../Hero/SystemPipelineExplorer.jsx';
import { SectionHeading } from '../ui/SectionHeading.jsx';

export function SystemArchitectureBand() {
  return (
    <section
      aria-labelledby="architecture-heading"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-base)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              index="00 / Interactive Architecture"
              title="How My Systems Are Structured"
              subtitle="Inspect the execution pipeline, model runtime, and safety boundaries behind my three flagship builds before diving into the full case studies."
            />
            <div className="mt-6 space-y-3 border-t border-[var(--border-subtle)] pt-5 text-xs leading-relaxed text-[var(--text-muted)]">
              <p>
                <span className="font-mono font-semibold text-[var(--text-primary)] uppercase">
                  Core Focus:{' '}
                </span>
                Local AI Orchestration · FastAPI Backends · RAG Pipelines · Computer Vision
              </p>
              <p>
                <span className="font-mono font-semibold text-[var(--accent)] uppercase">
                  Proven Stack:{' '}
                </span>
                Python · JavaScript · React · FastAPI · PyTorch · Ollama · ChromaDB
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SystemPipelineExplorer />
          </div>
        </div>
      </div>
    </section>
  );
}
