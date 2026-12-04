interface TransformationVisualProps {
  title: string;
  stages: { id: string; label: string }[];
}

export function TransformationVisual({ title, stages }: TransformationVisualProps) {

  return (
    <div
      className="relative w-full min-w-0 max-w-full overflow-hidden rounded-sm border border-white/10 bg-navy-mid/40 p-5 sm:p-6"
      aria-hidden="true"
    >
      <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
        {title}
      </p>
      <ol className="space-y-3">
        {stages.map((stage, index) => (
          <li key={stage.id} className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-gold/40 font-serif text-sm text-gold">
              {stage.id}
            </span>
            <span className="min-w-0 flex-1 border-b border-white/10 pb-3 text-sm text-white/90">
              {stage.label}
            </span>
            {index < stages.length - 1 ? (
              <span className="hidden text-gold/70 sm:inline">→</span>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
