import { HoverLift } from "@/components/ui/reveal";

export function TestimonialCard({ testimonial }) {
  return (
    <HoverLift>
      <article className="surface-glass h-full rounded-2xl border border-slate-200 p-6">
        <p className="text-base leading-7 text-slate-700">“{testimonial.quote}”</p>
        <div className="mt-6 border-t border-slate-200 pt-4">
          <p className="font-medium text-slate-900">{testimonial.name}</p>
          <p className="text-sm text-slate-500">{testimonial.role}</p>
        </div>
      </article>
    </HoverLift>
  );
}
