import { profile } from "@/data/portfolio";
import Reveal from "./Reveal";
import ContactForm from "./ContactForm";
import { CopyEmail, LocalTime } from "./ContactExtras";
import SpotCard from "./SpotCard";
import RotatingWord from "./RotatingWord";
import HelloRibbon from "./HelloRibbon";
import Tilt from "./Tilt";

const tile = "p-6 sm:p-7";
const tileLabel = "font-mono text-[11px] uppercase tracking-[0.2em] text-white/40";

/** Circular text that slowly spins around a pulsing dot */
function SpinBadge({ text }: { text: string }) {
  return (
    <div className="relative grid h-36 w-36 shrink-0 place-items-center sm:h-44 sm:w-44">
      <svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full"
        style={{ animation: "slow-spin 22s linear infinite" }}
        aria-hidden
      >
        <defs>
          <path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current font-mono text-[13px] font-semibold uppercase text-white/70">
          {/* textLength stretches the words to exactly one lap around the circle (2π × 78) */}
          <textPath href="#circ" textLength="486" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="relative grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-accent-2 to-accent text-on-accent shadow-[0_10px_40px_-8px_var(--glow)]">
        <span className="absolute inset-0 animate-ping rounded-full bg-accent/40" />
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="relative">
          <path d="M7 17L17 7M8 7h9v9" />
        </svg>
      </span>
    </div>
  );
}

export default function Contact() {
  const wa = `https://wa.me/${profile.mobile.replace(/\D/g, "")}`;

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <Reveal>
          <div className="flex items-center justify-between border-t border-line pt-4 font-mono text-xs uppercase tracking-[0.2em]">
            <span className="text-accent">(04)</span>
            <span className="text-white/50">Contact</span>
          </div>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
            <h2 aria-label="Let's talk." className="display text-[clamp(3.4rem,11vw,9.5rem)]">
              Let&apos;s{" "}
              <RotatingWord words={["talk", "build", "create", "ship"]} />
            </h2>
            <SpinBadge
              text={
                profile.available
                  ? "Available for new projects • Open to work • "
                  : "Currently booked • Say hi anyway • "
              }
            />
          </div>
        </Reveal>

        <Reveal delay={0.05} className="mt-6">
          <HelloRibbon />
        </Reveal>

        <div className="mt-10 grid gap-5 lg:mt-20 lg:grid-cols-12 lg:gap-6">
          {/* ---- left: quick ways to reach me ---- */}
          <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-5">
            <Reveal delay={0.04}>
              <p className="max-w-md text-lg leading-relaxed text-white/60 sm:text-xl">
                Have a project, an idea or just want to say hi? Drop me a line, I usually reply within a day.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <SpotCard className={tile}>
                <p className={tileLabel}>Email</p>
                <div className="mt-3">
                  <CopyEmail email={profile.email} />
                </div>
              </SpotCard>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              <Reveal delay={0.12}>
                <SpotCard className={`${tile} h-full`}>
                  <p className={tileLabel}>Mobile</p>
                  <p className="mt-3 text-xl font-extrabold tracking-tight">{profile.mobile}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={`tel:${profile.mobile.replace(/\s/g, "")}`}
                      className="rounded-full border border-line px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors hover:border-accent hover:bg-accent hover:text-on-accent"
                    >
                      Call
                    </a>
                    <a
                      href={wa}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-line px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors hover:border-accent hover:bg-accent hover:text-on-accent"
                    >
                      WhatsApp ↗
                    </a>
                  </div>
                </SpotCard>
              </Reveal>

              <Reveal delay={0.16}>
                <SpotCard className={`${tile} h-full`}>
                  <p className={tileLabel}>{profile.location}</p>
                  <p className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                    <LocalTime timeZone="Africa/Cairo" />
                  </p>
                  <p className="mt-4 flex items-center gap-2.5 text-sm text-white/65">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                    </span>
                    {profile.available ? "Open to new projects" : "Currently booked"}
                  </p>
                </SpotCard>
              </Reveal>
            </div>

            <Reveal delay={0.2}>
              <SpotCard className={tile}>
                <p className={tileLabel}>Elsewhere</p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {profile.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-xs font-bold uppercase tracking-[0.12em] transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-on-accent"
                    >
                      {s.label}
                      <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden>
                        ↗
                      </span>
                    </a>
                  ))}
                </div>
              </SpotCard>
            </Reveal>
          </div>

          {/* ---- right: compose window ---- */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <Tilt className="h-full">
            <div className="relative h-full">
              {/* glow behind the window */}
              <div aria-hidden className="pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] bg-accent/10 blur-3xl" />
              <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface/90 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl">
                {/* title bar */}
                <div className="flex items-center gap-3 border-b border-line bg-white/[0.03] px-5 py-3.5">
                  <div className="flex gap-1.5" aria-hidden>
                    <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                    <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                    <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                  </div>
                  <p className="min-w-0 truncate font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
                    new-message <span className="text-white/25">→</span> {profile.name.split(" ")[0].toLowerCase()}
                  </p>
                  <span className="ml-auto hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-accent sm:flex">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Draft
                  </span>
                </div>

                <div className="flex-1 p-6 sm:p-9">
                  <h3 className="display text-3xl sm:text-4xl">
                    Start a <span className="grad-text">project</span>
                  </h3>
                  <p className="mt-3 text-sm text-white/50">It takes about a minute. Tell me what you have in mind.</p>
                  <div className="mt-8">
                    <ContactForm />
                  </div>
                </div>
              </div>
            </div>
            </Tilt>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
