import { Icon } from "@/components/ui/icons";
import { HoverLift } from "@/components/ui/reveal";

export function ServiceCard({ service }) {
  return (
    <HoverLift>
      <article className="surface-glass group h-full rounded-2xl border border-slate-200 p-6 transition-colors hover:border-emerald-300">
        <div className="flex items-start justify-between gap-4">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 transition-colors group-hover:bg-emerald-200">
            <Icon name={service.icon} className="h-5 w-5" />
          </span>
          <p className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-500">{service.metric}</p>
        </div>

        <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl font-semibold text-slate-900">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-slate-600">{service.description}</p>

        <ul className="mt-5 space-y-2">
          {service.bullets.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
              <Icon name="check" className="h-4 w-4 text-emerald-600" />
              {item}
            </li>
          ))}
        </ul>
      </article>
    </HoverLift>
  );
}
