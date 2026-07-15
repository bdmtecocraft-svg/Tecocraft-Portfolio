"use client";

import { caseStudies } from "@/lib/data";
import { Reveal } from "./Reveal";

export function CaseStudy() {
  return (
    <section id="case-studies" className="relative px-6 py-24 md:py-32">
      <div className="pointer-events-none absolute right-1/4 top-10 h-[380px] w-[600px] rounded-full bg-brand/10 blur-[130px]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-2">
              Case Studies
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-3xl font-black tracking-tight md:text-5xl">
              From problem to product
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 space-y-6">
          {caseStudies.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <article className="card-border grid gap-8 rounded-3xl p-8 transition-colors md:grid-cols-[1fr_1.4fr] md:p-10">
                <div>
                  <h3 className="text-2xl font-black tracking-tight md:text-3xl">
                    {c.title}
                  </h3>
                  <p className="mt-1 text-brand-2">{c.subtitle}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {c.results.map((r) => (
                      <span
                        key={r}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/70"
                      >
                        ✓ {r}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-white/40">
                      Challenge
                    </p>
                    <p className="mt-1.5 text-white/70">{c.problem}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-white/40">
                      Solution
                    </p>
                    <p className="mt-1.5 text-white/70">{c.solution}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
