import { profile } from "@/data/portfolio";
import Reveal from "./Reveal";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-x">
        <Reveal>
          <div className="flex items-center justify-between border-t border-line pt-4 font-mono text-xs uppercase tracking-[0.2em]">
            <span className="text-accent">(04)</span>
            <span className="text-white/50">Contact</span>
          </div>
          <h2 className="display mt-8 text-[clamp(3.4rem,11vw,9.5rem)]">
            Let&apos;s <span className="text-stroke">talk</span>
            <span className="text-accent">.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-14 lg:grid-cols-12">
          {/* details */}
          <Reveal delay={0.05} className="lg:col-span-5">
            <p className="max-w-sm text-xl leading-relaxed text-white/60">
              Have a project, an idea or just want to say hi? Fill in the form
              or reach out directly. I usually reply within a day.
            </p>

            <dl className="mt-10 border-t border-line">
              <div className="border-b border-line py-5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                  Email
                </dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${profile.email}`}
                    className="break-all text-xl font-bold underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent sm:text-2xl"
                  >
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div className="border-b border-line py-5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                  Mobile{" "}
                </dt>
                <dd className="mt-2 text-xl font-bold text-accent">
                  {profile.mobile}
                </dd>
              </div>
              <div className="border-b border-line py-5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                  Based in
                </dt>
                <dd className="mt-2 text-xl font-bold">{profile.location}</dd>
              </div>
              <div className="border-b border-line py-5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                  Status
                </dt>
                <dd className="mt-2 flex items-center gap-3 text-xl font-bold">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
                  </span>
                  {profile.available
                    ? "Open to new projects"
                    : "Currently booked"}
                </dd>
              </div>
              <div className="py-5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40">
                  Elsewhere
                </dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {profile.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-line px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition-colors hover:border-accent hover:bg-accent hover:text-on-accent"
                    >
                      {s.label} ↗
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </Reveal>

          {/* form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="relative rounded-3xl border border-line bg-surface/70 p-7 backdrop-blur-sm sm:p-10">
              <span
                aria-hidden
                className="absolute -top-px left-10 h-1 w-24 bg-accent"
              />
              <p className="eyebrow">Send a message</p>
              <h3 className="display mt-4 text-3xl sm:text-4xl">
                Start a project
              </h3>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
