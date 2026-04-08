import Link from "next/link";
import { BrandLogo } from "@/components/layout/brand-logo";
import { company, navigation } from "@/lib/site-content";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-slate-200 bg-white/70">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-10 sm:px-8 lg:grid-cols-[1.5fr_1fr_1fr] lg:px-10">
        <div>
          <BrandLogo />
          <p className="mt-3 max-w-md text-sm text-slate-600">
            We help dental clinics get more patient bookings with simple, clear digital marketing.
          </p>
          <p className="mt-4 text-sm font-medium text-emerald-800">{company.email}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-800">Navigation</h3>
          <ul className="mt-3 space-y-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-slate-600 transition-colors hover:text-slate-900">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-800">Call to Action</h3>
          <p className="mt-3 text-sm text-slate-600">
            Want more patient calls and bookings for your clinic? Let&apos;s talk.
          </p>
          <Link
            href="#contact"
            className="mt-4 inline-flex rounded-full border border-slate-300 bg-white px-4 py-2 text-sm text-slate-900 transition-colors hover:bg-slate-100"
          >
            {company.primaryCta}
          </Link>
        </div>
      </div>
      <div className="border-t border-slate-200 px-6 py-5 text-xs text-slate-500 sm:px-8 lg:px-10">
        © {new Date().getFullYear()} {company.name}. Built for performance and clarity.
      </div>
    </footer>
  );
}
