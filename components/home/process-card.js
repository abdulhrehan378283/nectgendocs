export function ProcessCard({ step, index }) {
  return (
    <article className="surface-glass relative rounded-2xl border border-slate-200 p-6">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-xs uppercase tracking-[0.18em] text-emerald-700">{step.tag}</span>
        <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-slate-400">
          {(index + 1).toString().padStart(2, "0")}
        </span>
      </div>
      <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-slate-900">{step.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
    </article>
  );
}
