import Image from "next/image";

export function BrandLogo({ showWordmark = true }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl shadow-[0_10px_24px_rgba(59,130,246,0.25)]">
        <Image src="/nextgendocs-mark.svg" alt="NextGenDocs mark" width={40} height={40} priority />
      </span>
      {showWordmark ? (
        <span className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-slate-900">
          NextGenDocs
        </span>
      ) : null}
    </span>
  );
}
