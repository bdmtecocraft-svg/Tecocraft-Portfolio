import { company } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <a href="#top" className="flex items-center gap-2 font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-2 to-accent text-sm font-black text-white">
              T
            </span>
            <span className="text-lg">
              Teco<span className="gradient-text">craft</span>
            </span>
          </a>

          <div className="flex flex-wrap items-center justify-center gap-5">
            {company.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-white/55 transition-colors hover:text-white"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/5 pt-6 text-center text-xs text-white/40 md:flex-row md:text-left">
          <p>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p>ISO 9001:2015 Certified · Surat, Gujarat, India</p>
        </div>
      </div>
    </footer>
  );
}
