import { skillGroups } from "@/data/portfolio";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  const all = skillGroups.flatMap((g) => g.items);

  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading index="02" label="Skills">
          Tools I reach for to ship <span className="text-accent">great interfaces</span>.
        </SectionHeading>

        <ul className="mt-16 border-t border-line">
          {skillGroups.map((g, i) => (
            <li key={g.title} className="group border-b border-line transition-colors duration-300 hover:bg-accent hover:text-on-accent">
              <Reveal delay={0.05 * i}>
                <div className="grid items-center gap-3 px-1 py-8 sm:px-4 md:grid-cols-[5rem_1fr_1.6fr] md:gap-8">
                  <span className="font-mono text-xs text-accent group-hover:text-on-accent">0{i + 1}</span>
                  <h3 className="display text-4xl sm:text-5xl">{g.title}</h3>
                  <p className="text-lg leading-relaxed text-white/60 group-hover:text-on-accent">
                    {g.items.join("  /  ")}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      <div
        aria-hidden
        className="mt-20 w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
      >
        <div className="marquee-track">
          {[...all, ...all].map((s, i) => (
            <span key={i} className="display text-outline mx-5 flex items-center gap-10 whitespace-nowrap text-5xl sm:text-7xl">
              {s}
              <span className="text-3xl text-accent [-webkit-text-stroke:0]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
