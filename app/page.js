import Link from "next/link";
import { HeroVisual } from "@/components/home/hero-visual";
import { ServiceCard } from "@/components/home/service-card";
import { ProcessCard } from "@/components/home/process-card";
import { CaseStudyCard } from "@/components/home/case-study-card";
import { TestimonialCard } from "@/components/home/testimonial-card";
import { CtaBanner } from "@/components/home/cta-banner";
import { ContactForm } from "@/components/contact/contact-form";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  caseStudies,
  company,
  faqItems,
  heroStats,
  processSteps,
  services,
  testimonials,
  trustSignals,
} from "@/lib/site-content";

export default function HomePage() {
  const organizationLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: "https://nextgendocs.us",
    email: company.email,
    description:
      "NextGenDocs helps dental clinics get more patient bookings using clear digital marketing.",
  };

  return (
    <>
      <section id="home" className="mx-auto w-full max-w-6xl px-6 pb-20 pt-16 sm:px-8 lg:px-10 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.96fr]">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-1 text-xs uppercase tracking-[0.18em] text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.45)]" />
              Dental Marketing Made Simple
            </p>
            <h1 className="mt-6 max-w-xl font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              We help dentists get more booked patients every month.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              No confusing jargon. No complicated dashboards. Just clear marketing that brings more
              calls, more bookings, and better growth for your dental clinic.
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

            <dl className="mt-10 grid gap-3 sm:grid-cols-3">
              {heroStats.map((item, index) => (
                <Reveal key={item.label} delay={0.08 * (index + 1)}>
                  <div className="surface-glass rounded-2xl border border-slate-200 p-4">
                    <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">{item.label}</dt>
                    <dd className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold text-slate-900">
                      {item.value}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.15}>
            <HeroVisual />
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-14">
          <p className="text-xs uppercase tracking-[0.16em] text-slate-500">Clinics we have helped</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {trustSignals.map((name) => (
              <span
                key={name}
                className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm text-slate-600"
              >
                {name}
              </span>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="section-divider mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10" />

      <section className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-8 lg:px-10" id="services">
        <Reveal>
          <SectionHeading
            eyebrow="Services"
            title="Everything your dental clinic needs to get more patients"
            description="We focus on simple systems that your team can understand and use every day."
          />
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.06}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-20 sm:px-8 lg:px-10" id="process">
        <Reveal>
          <SectionHeading
            eyebrow="How We Work"
            title="A clear 4-step plan"
            description="You always know what we are doing and what results to expect next."
          />
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2">
          {processSteps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.08}>
              <ProcessCard step={step} index={index} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-20 sm:px-8 lg:px-10" id="results">
        <Reveal>
          <SectionHeading
            eyebrow="Results"
            title="Real wins from dental clinics"
            description="These are practical results from focused dental marketing work."
          />
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-3">
          {caseStudies.map((study, index) => (
            <Reveal key={study.client} delay={index * 0.08}>
              <CaseStudyCard study={study} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-20 sm:px-8 lg:px-10" id="reviews">
        <Reveal>
          <SectionHeading
            eyebrow="Reviews"
            title="What dentists say about working with us"
            description="Simple communication, better bookings, and less stress for clinic teams."
          />
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.08}>
              <TestimonialCard testimonial={testimonial} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 grid gap-4 rounded-2xl border border-slate-200 bg-white/80 p-6 md:grid-cols-3">
          {faqItems.map((item, index) => (
            <Reveal key={item.question} delay={index * 0.06}>
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-slate-900">
                  {item.question}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.answer}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-24 sm:px-8 lg:px-10" id="contact">
        <Reveal>
          <CtaBanner />
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <Reveal delay={0.08}>
            <div className="surface-glass rounded-2xl border border-slate-200 p-6 sm:p-8">
              <p className="text-sm uppercase tracking-[0.18em] text-emerald-700">Contact Us</p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-semibold text-slate-900">
                Tell us about your clinic
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Fill the form and your email app will open with everything ready to send.
              </p>
              <div className="mt-6 rounded-2xl border border-slate-200 bg-white/70 p-5">
                <p className="text-sm text-slate-500">Email</p>
                <p className="mt-1 text-base font-semibold text-slate-900">{company.email}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }} />
    </>
  );
}
