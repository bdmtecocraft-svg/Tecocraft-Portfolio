"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { company } from "@/lib/data";
import { Reveal } from "./Reveal";

export function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Demo only — wire this up to your email service or CRM.
    setSent(true);
  };

  return (
    <section id="contact" className="relative px-6 py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/15 blur-[150px]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-2">
                Contact Us
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="text-3xl font-black tracking-tight md:text-5xl">
                Let's build something great
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-md text-white/65">
                Tell us about your project and our team will get back to you
                within one business day.
              </p>
            </Reveal>

            <div className="mt-10 space-y-5">
              <Reveal delay={0.15}>
                <a
                  href={`mailto:${company.email}`}
                  className="flex items-center gap-4 text-white/80 transition-colors hover:text-white"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5">
                    ✉️
                  </span>
                  <span>{company.email}</span>
                </a>
              </Reveal>
              <Reveal delay={0.2}>
                <a
                  href={`tel:${company.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-4 text-white/80 transition-colors hover:text-white"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5">
                    📞
                  </span>
                  <span>{company.phone}</span>
                </a>
              </Reveal>
              <Reveal delay={0.25}>
                <div className="flex items-start gap-4 text-white/70">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5">
                    📍
                  </span>
                  <span className="max-w-xs">{company.address}</span>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="card-border rounded-3xl p-7 md:p-8">
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full min-h-[320px] flex-col items-center justify-center text-center"
                >
                  <div className="text-5xl">🎉</div>
                  <h3 className="mt-4 text-xl font-bold">Thank you!</h3>
                  <p className="mt-2 text-white/60">
                    Your message is ready to send. Connect this form to your
                    email or CRM to receive submissions.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Name" name="name" placeholder="Jane Doe" />
                    <Field
                      label="Email"
                      name="email"
                      type="email"
                      placeholder="jane@company.com"
                    />
                  </div>
                  <Field
                    label="Company"
                    name="company"
                    placeholder="Your company"
                    required={false}
                  />
                  <div>
                    <label className="mb-1.5 block text-sm text-white/70">
                      Project details
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      placeholder="Tell us what you're building…"
                      className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition-colors placeholder:text-white/30 focus:border-brand"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-white py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required = true,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm text-white/70">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition-colors placeholder:text-white/30 focus:border-brand"
      />
    </div>
  );
}
