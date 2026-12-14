import { about, experience, profile } from "@/data/portfolio";
import CountUp from "./CountUp";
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
          <Reveal className="lg:col-span-5">
            <SpotCard className="group relative h-full min-h-[26rem] !p-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover object-[50%_20%] transition-transform duration-[1200ms] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/20 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-br from-accent/25 via-transparent to-transparent mix-blend-soft-light" />

              <div className="absolute left-5 top-5 flex items-center gap-2.5 rounded-full border border-white/15 bg-black/40 px-3.5 py-2 backdrop-blur-xl">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#f4f1ea]">
                  {profile.available ? "Open to work" : "Booked"}
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 text-[#f4f1ea] sm:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                  {profile.role}
                </p>
                <p className="display  mt-2 text-4xl sm:text-5xl">
                  {profile.name}
                </p>
                <p className="mt-3 flex items-center gap-2 text-sm text-[#f4f1ea]/70">
                  <span aria-hidden>◎</span> {profile.location}
                </p>
              </div>
            </SpotCard>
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

        {/* ---------- Experience timeline ---------- */}
        <div className="mt-24 sm:mt-32">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Experience</p>
                <h3 className="display mt-4 text-3xl sm:text-5xl">
                  Where I&apos;ve <span className="text-stroke">worked</span>
                </h3>
              </div>
              <span className="hidden font-mono text-xs uppercase tracking-[0.2em] text-white/40 sm:block">
                {experience.length} roles
              </span>
            </div>
          </Reveal>

          <ol className="relative mt-12 space-y-5 pl-8 sm:pl-12">
            {/* vertical line */}
            <span
              aria-hidden
              className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-accent via-accent/30 to-transparent sm:left-[11px]"
            />

            {experience.map((e, i) => (
              <li key={e.role + e.company} className="relative">
                {/* node */}
                <span
                  aria-hidden
                  className="absolute -left-8 top-8 grid h-[15px] w-[15px] place-items-center rounded-full border border-accent bg-ink sm:-left-12 sm:h-[23px] sm:w-[23px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_12px_var(--color-accent)] sm:h-2 sm:w-2" />
                </span>

                <Reveal delay={0.05 * i}>
                  <SpotCard
                    as="article"
                    className="p-6 transition-transform duration-300 hover:-translate-y-0.5 sm:p-8"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                      <h4 className="text-xl font-bold tracking-tight sm:text-2xl">
                        {e.role}
                      </h4>
                      <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                        {e.period}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-white/50">
                      {e.company}
                    </p>
                    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/60 sm:text-base">
                      {e.summary}
                    </p>
                  </SpotCard>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
