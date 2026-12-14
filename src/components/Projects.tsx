import { projects } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Projects() {
  return (
    <section id="work" className="section">
      <div className="container-x">
        <SectionHeading index="03" label="Selected work">
          Things I&apos;ve built <span className="text-stroke">recently</span>.
        </SectionHeading>

        <ol className="mt-16 border-t border-line">
          {projects.map((p, i) => (
            <li
              key={p.title}
              className="group border-b border-line transition-colors duration-300 hover:bg-accent hover:text-on-accent"
            >
              <Reveal delay={0.05 * i}>
                <div className="grid gap-6 px-1 py-9 sm:px-4 md:grid-cols-[4rem_1.6fr_1fr] md:gap-8 lg:grid-cols-[4rem_1.6fr_1fr_auto]">
                  <span className="font-mono text-xs text-accent group-hover:text-on-accent">
                    0{i + 1}
                  </span>

                  <div>
                    <h3 className="display text-4xl transition-transform duration-300 group-hover:translate-x-2 sm:text-6xl">
                      {p.title}
                    </h3>
                    <p className="mt-4 max-w-xl leading-relaxed text-white/60 group-hover:text-on-accent">
                      {p.description}
                    </p>
                  </div>

                  <ul className="flex flex-wrap content-start gap-2">
                    {p.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white/70 group-hover:border-on-accent/40 group-hover:text-on-accent"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-start gap-3 md:col-start-2 lg:col-start-auto">
                    {p.href && (
                      <a
                        href={p.href}
                        data-cursor="Open"
                        target="_blank"
                        rel="noreferrer"
                        className="grid h-12 place-items-center rounded-full bg-accent px-6 text-xs font-bold uppercase tracking-[0.12em] text-on-accent transition group-hover:bg-ink group-hover:text-white"
                      >
                        Live demo ↗
                      </a>
                    )}

                    {p.repo && (
                      <a
                        href={p.repo}
                        data-cursor="Code"
                        target="_blank"
                        rel="noreferrer"
                        className="grid h-12 place-items-center rounded-full border border-current px-6 text-xs font-bold uppercase tracking-[0.12em] opacity-70 transition hover:opacity-100"
                      >
                        Source
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
