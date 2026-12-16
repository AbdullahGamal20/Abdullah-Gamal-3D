import { about, experience, profile } from "@/data/portfolio";
import CountUp from "./CountUp";
import ExperienceList from "./ExperienceList";
import PortraitCard3D from "./PortraitCard3D";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SpotCard from "./SpotCard";

export default function About() {
  const [lead, ...others] = about.paragraphs;
  const [first] = profile.name.split(" ");

  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading index="01" label="About">
          {about.heading}
        </SectionHeading>

        {/* ---------- Bento grid ---------- */}
        <div className="mt-16 grid gap-4 sm:gap-5 lg:grid-cols-12">
          {/* Portrait */}
          <Reveal className="px-3 pb-3 sm:px-8 lg:col-span-5">
            <PortraitCard3D
              src={profile.photo}
              name={profile.name}
              role={profile.role}
              location={profile.location}
              available={profile.available}
              chips={["Next.js", "Three.js", "TypeScript"]}
            />
          </Reveal>

          <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-7">
            {/* Intro */}
            <Reveal delay={0.08} className="flex-1">
              <SpotCard className="h-full p-7 sm:p-10">
                <p className="eyebrow">Hi, I&apos;m {first}</p>
                <p className="mt-5 text-2xl font-semibold leading-snug tracking-tight sm:text-[2rem]">
                  {lead}
                </p>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-white/60 sm:text-lg">
                  {others.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </SpotCard>
            </Reveal>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-5">
              {about.stats.map((s, i) => (
                <Reveal key={s.label} delay={0.12 + i * 0.07}>
                  <SpotCard className="h-full px-4 py-6 sm:px-7 sm:py-8">
                    <p className="grad-text text-4xl font-extrabold tabular-nums sm:text-6xl">
                      <CountUp value={s.value} />
                    </p>
                    <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.16em] text-white/50 sm:text-xs">
                      {s.label}
                    </p>
                  </SpotCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* ---------- Experience ---------- */}
        <div className="mt-24 sm:mt-32">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
              <div>
                <p className="eyebrow">Experience</p>
                <h3 className="display mt-4 text-[clamp(2.5rem,7vw,5rem)]">
                  Where I&apos;ve <span className="text-stroke">worked</span>
                </h3>
              </div>

              <dl className="flex gap-3">
                {[
                  [String(experience.length), "Roles"],
                  [String(new Set(experience.map((e) => e.company)).size), "Companies"],
                  [
                    String(
                      Math.min(
                        ...experience.flatMap((e) => e.period.match(/\d{4}/g) ?? []).map(Number),
                      ),
                    ),
                    "Since",
                  ],
                ].map(([v, k]) => (
                  <div
                    key={k}
                    className="rounded-2xl border border-line bg-ink/50 px-4 py-3 sm:px-5"
                  >
                    <dd className="grad-text text-xl font-extrabold tabular-nums sm:text-2xl">
                      {v}
                    </dd>
                    <dt className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
                      {k}
                    </dt>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div className="mt-12">
            <ExperienceList items={experience} />
          </div>
        </div>
      </div>
    </section>
  );
}
