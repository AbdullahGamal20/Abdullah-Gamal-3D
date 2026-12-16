const HELLOS = [
  { t: "Hello", lang: "en" },
  { t: "أهلاً", lang: "ar" },
  { t: "Hola", lang: "es" },
  { t: "Bonjour", lang: "fr" },
  { t: "你好", lang: "zh" },
  { t: "Ciao", lang: "it" },
  { t: "こんにちは", lang: "ja" },
  { t: "Olá", lang: "pt" },
  { t: "Hallo", lang: "de" },
];

/** Slow ribbon of "hello" in many languages, alternating filled and outlined */
export default function HelloRibbon() {
  return (
    <div
      aria-hidden
      className="relative -mx-6 overflow-hidden py-6 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
    >
      <div className="marquee-track" style={{ animationDuration: "46s" }}>
        {[...HELLOS, ...HELLOS].map((h, i) => (
          <span key={i} className="mx-6 flex items-center gap-12 whitespace-nowrap">
            <span
              lang={h.lang}
              className={`text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-none ${
                i % 2 ? "text-stroke" : "text-white/85"
              } ${h.lang === "ar" ? "" : "uppercase tracking-tight"}`}
            >
              {h.t}
            </span>
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
