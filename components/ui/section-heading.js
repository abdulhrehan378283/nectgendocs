export function SectionHeading({ eyebrow, title, description, align = "left" }) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <header className={`mb-10 flex max-w-3xl flex-col gap-4 ${alignClass}`}>
      {eyebrow ? (
        <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-1 text-xs font-medium tracking-[0.18em] text-emerald-700 uppercase">
          <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.45)]" />
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description ? <p className="text-base text-slate-600 sm:text-lg">{description}</p> : null}
    </header>
  );
}
