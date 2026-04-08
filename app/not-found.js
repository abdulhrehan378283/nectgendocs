import Link from "next/link";

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[60vh] w-full max-w-4xl flex-col items-center justify-center px-6 py-20 text-center sm:px-8">
      <p className="rounded-full border border-slate-200 bg-white/80 px-4 py-1 text-xs uppercase tracking-[0.18em] text-emerald-700">
        404
      </p>
      <h1 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-semibold text-slate-900 sm:text-5xl">
        This page does not exist yet.
      </h1>
      <p className="mt-4 max-w-xl text-slate-600">Let&apos;s get you back to the main experience.</p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white"
      >
        Return Home
      </Link>
    </section>
  );
}
