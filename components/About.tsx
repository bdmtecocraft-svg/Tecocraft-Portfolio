"use client";

import { Reveal } from "./Reveal";

const highlights = [
  {
    title: "Product-first engineering",
    desc: "We treat every build as a product — obsessing over UX, performance and maintainability, not just shipping code.",
  },
  {
    title: "ISO 9001:2015 certified",
    desc: "Quality processes are baked into how we plan, build and deliver, so you get consistency at every milestone.",
  },
  {
    title: "12+ years, 300+ deliveries",
    desc: "From startups to established brands, we've launched 200+ apps and 500+ websites across industries and geographies.",
  },
];

export function About() {
  return (
    <section id="about" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2 lg:items-center">
        <div>
          <Reveal>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-2">
              About Us
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-3xl font-black leading-tight tracking-tight md:text-5xl">
              A partner that engineers your growth
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-white/65 md:text-lg">
              Tecocraft offers high-end web, mobile and custom software
              development services designed to automate your business processes
              and deliver better experiences for your customers. We build
              ultra-modern, intuitive and futuristic on-demand solutions tailored
              to startups, SMEs and established brands alike.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 text-white/65 md:text-lg">
              With 100+ technology experts under one roof, we cover the full
              product journey — strategy, design, engineering and growth.
            </p>
          </Reveal>
        </div>

        <div className="space-y-4">
          {highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.1}>
              <div className="card-border rounded-2xl p-6 transition-colors">
                <h3 className="text-lg font-bold">{h.title}</h3>
                <p className="mt-2 text-sm text-white/60">{h.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
