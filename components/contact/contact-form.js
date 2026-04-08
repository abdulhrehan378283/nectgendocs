"use client";

import { useState } from "react";
import { company } from "@/lib/site-content";

export function ContactForm() {
  const [name, setName] = useState("");
  const [clinic, setClinic] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(event) {
    event.preventDefault();

    const subject = `Quote Request - ${name || "Dental Clinic"}`;
    const body = [
      `Name: ${name}`,
      clinic ? `Clinic: ${clinic}` : null,
      `Phone: ${phone}`,
      "",
      "Message:",
      message,
    ]
      .filter(Boolean)
      .join("\n")
      .trim();

    const mailtoUrl = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.assign(mailtoUrl);
  }

  return (
    <form onSubmit={onSubmit} className="surface-glass rounded-2xl border border-slate-200 p-6 sm:p-8">
      <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold text-slate-900">
        Contact Us
      </h2>
      <p className="mt-2 text-sm text-slate-600">
        Fill this form and your email app will open to send your message to {company.email}.
      </p>

      <div className="mt-6 grid gap-4">
        <input
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Your name"
          className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none ring-emerald-200 focus:ring-2"
        />
        <input
          value={clinic}
          onChange={(event) => setClinic(event.target.value)}
          placeholder="Clinic name (optional)"
          className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none ring-emerald-200 focus:ring-2"
        />
        <input
          required
          type="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          placeholder="Phone number"
          className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none ring-emerald-200 focus:ring-2"
        />
        <textarea
          required
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Tell us what help you need"
          rows={5}
          className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none ring-emerald-200 focus:ring-2"
        />
      </div>

      <button
        type="submit"
        className="mt-5 inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white"
      >
        Send Email
      </button>
    </form>
  );
}
