import { HoverLift } from "@/components/ui/reveal";

export function CaseStudyCard({ study }) {
  return (
    <HoverLift>
      <article className="surface-glass h-full rounded-2xl border border-slate-200 p-6 transition-colors hover:border-sky-300">
        <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.16em] text-slate-500">
          <span>{study.industry}</span>
          <span className="rounded-full border border-slate-200 px-3 py-1">Case Study</span>
        </div>

        <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-semibold text-slate-900">
          {study.client}
        </h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">{study.headline}</p>

        <p className="mt-5 text-base font-medium text-emerald-700">{study.result}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {study.metrics.map((metric) => (
            <li
              key={metric}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-700"
            >
              {metric}
            </li>
          ))}
        </ul>
      </article>
    </HoverLift>
  );
}
