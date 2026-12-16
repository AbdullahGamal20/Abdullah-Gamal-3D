import { skillGroups } from "@/data/portfolio";
import SectionHeading from "./SectionHeading";
import SkillsOrbit from "./SkillsOrbit";

export default function Skills() {
  const all = skillGroups.flatMap((g) => g.items);

  return (
    <section id="skills" className="section">
      <div className="container-x">
        <SectionHeading index="02" label="Skills">
          Tools I reach for to ship <span className="text-accent">great interfaces</span>.
        </SectionHeading>

        <SkillsOrbit groups={skillGroups} />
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
