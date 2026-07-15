"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/lib/data";
import { Reveal, stagger, item } from "./Reveal";

const gradients = [
  "from-brand to-accent",
  "from-brand-2 to-brand",
  "from-accent to-brand-2",
  "from-brand to-brand-2",
  "from-accent to-brand",
];

export function Portfolio() {
  return (
    <section id="portfolio" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-brand-2">
                Portfolio
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="max-w-xl text-3xl font-black tracking-tight md:text-5xl">
                Selected work we're proud of
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-white/60">
              A snapshot of digital products and platforms we've designed and
              engineered for clients worldwide.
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
          {portfolio.map((p, i) => (
            <motion.a
              key={p.title}
              href="#contact"
              variants={item}
              whileHover={{ y: -6 }}
              className="card-border group overflow-hidden rounded-2xl transition-colors"
            >
              <div
                className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${
                  gradients[i % gradients.length]
                }`}
              >
                <span className="text-3xl font-black tracking-tight text-white/90">
                  {p.title}
                </span>
                <div className="absolute inset-0 bg-black/10 transition-opacity group-hover:opacity-0" />
              </div>
              <div className="p-6">
                <span className="text-xs font-medium uppercase tracking-wider text-brand-2">
                  {p.category}
                </span>
                <h3 className="mt-1 text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-white/60">{p.desc}</p>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
