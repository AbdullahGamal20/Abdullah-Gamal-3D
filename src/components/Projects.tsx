import { projects } from "@/data/portfolio";
import ProjectRow from "./ProjectRow";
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
            <ProjectRow
              key={p.title}
              index={i}
              title={p.title}
              description={p.description}
              tags={p.tags}
              href={p.href}
              repo={p.repo}
              accent={p.accent}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
