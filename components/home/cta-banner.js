import Link from "next/link";
import { company } from "@/lib/site-content";

export function CtaBanner() {
  return (
    <section className="rounded-[2rem] border border-slate-200 bg-[linear-gradient(140deg,rgba(167,243,208,0.45),rgba(191,219,254,0.4),rgba(221,214,254,0.45))] p-8 shadow-[0_22px_60px_rgba(15,23,42,0.1)] sm:p-12">
      <p className="text-xs uppercase tracking-[0.18em] text-emerald-700">Ready To Scale?</p>
      <h2 className="mt-4 max-w-3xl font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
        Let&apos;s build your next growth system with premium creative, precise targeting, and clean execution.
      </h2>
      <p className="mt-5 max-w-2xl text-base text-slate-600 sm:text-lg">
        Get a simple growth plan made for your dental clinic.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="#contact"
          className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
        >
          {company.primaryCta}
        </Link>
        <Link
          href="#process"
          className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-white"
        >
          {company.secondaryCta}
        </Link>
      </div>
    </section>
  );
}
