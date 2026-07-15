"use client";

import { motion } from "framer-motion";
import { services } from "@/lib/data";
import { Reveal, stagger, item } from "./Reveal";

export function Services() {
  return (
    <section id="services" className="relative px-6 py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-accent/10 blur-[130px]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-2">
              Services
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="text-3xl font-black tracking-tight md:text-5xl">
              Everything you need to build & scale
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-white/60">
              End-to-end capabilities across mobile, web, marketing and dedicated
              talent — all under one roof.
            </p>
          </Reveal>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={item}
              whileHover={{ y: -6 }}
              className="card-border group flex flex-col rounded-2xl p-6 transition-colors"
            >
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-white/5 text-2xl">
                {s.icon}
              </div>
              <h3 className="text-lg font-bold">{s.title}</h3>
              <p className="mt-2 flex-1 text-sm text-white/60">{s.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-white/60"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
