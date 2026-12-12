import { about, experience, profile } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function About() {
  const [lead, ...others] = about.paragraphs;

  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading index="01" label="About">
          {about.heading}
        </SectionHeading>

        <div className="mt-16 grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="text-2xl font-semibold leading-snug tracking-tight sm:text-4xl">{lead}</p>
            <div className="mt-8 space-y-4 text-lg leading-relaxed text-white/55">
              {others.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <dl className="mt-12 grid grid-cols-1 border-y border-line sm:grid-cols-3">
              {[
                ["Based in", profile.location],
                ["Focus", profile.role],
                ["Status", profile.available ? "Open to work" : "Booked"],
              ].map(([k, v], i) => (
                <div key={k} className={`py-5 sm:px-5 ${i > 0 ? "border-t border-line sm:border-l sm:border-t-0" : "sm:pl-0"}`}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">{k}</dt>
                  <dd className="mt-2 font-bold">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="eyebrow">Experience</p>
            <ol className="mt-6 border-t border-line">
              {experience.map((e) => (
                <li key={e.role + e.company} className="group border-b border-line py-6 transition-colors hover:bg-accent hover:text-on-accent sm:px-4 sm:hover:-mx-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent group-hover:text-on-accent">
                    {e.period}
                  </p>
                  <h3 className="mt-2 text-xl font-bold tracking-tight">
                    {e.role} <span className="font-normal opacity-50">· {e.company}</span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55 group-hover:text-on-accent/80">{e.summary}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
