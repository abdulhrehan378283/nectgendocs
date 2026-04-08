import Link from "next/link";
import { ContactForm } from "@/components/contact/contact-form";
import { company } from "@/lib/site-content";

export const metadata = {
  title: "Contact",
  description: "Contact NextGenDocs. Send your dental clinic details by email for a free quote.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto w-full max-w-4xl px-6 py-16 sm:px-8 lg:py-24" id="contact">
      <div className="mb-8 text-center">
        <p className="text-sm uppercase tracking-[0.18em] text-emerald-700">Contact</p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-semibold text-slate-900 sm:text-5xl">
          Let&apos;s grow your dental clinic
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600">
          Fill the form below. It will open your email app and send the message directly to our inbox.
        </p>
      </div>

      <ContactForm />

      <div className="mt-6 text-center text-sm text-slate-600">
        Prefer direct email? <span className="font-medium text-slate-900">{company.email}</span>
      </div>

      <div className="mt-8 text-center">
        <Link href="/" className="text-sm font-medium text-emerald-700 hover:text-emerald-800">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
