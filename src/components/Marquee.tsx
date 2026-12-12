/** Solid orange ticker band; the track is doubled so the loop is seamless */
export default function Marquee({ items }: { items: string[] }) {
  return (
    <div aria-hidden className="overflow-hidden bg-accent py-3.5 text-on-accent">
      <div className="marquee-track">
        {[...items, ...items].map((t, i) => (
          <span
            key={i}
            className="mx-5 flex items-center gap-10 whitespace-nowrap font-mono text-sm font-bold uppercase tracking-[0.2em]"
          >
            {t}
            <span>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
