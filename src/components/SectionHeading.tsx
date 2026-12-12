import Reveal from "./Reveal";

/** Rule with "(01)" and the section name, then a giant headline */
export default function SectionHeading({
  index,
  label,
  children,
}: {
  index: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <div className="flex items-center justify-between border-t border-line pt-4 font-mono text-xs uppercase tracking-[0.2em]">
        <span className="text-accent">({index})</span>
        <span className="text-white/50">{label}</span>
      </div>
      <h2 className="display mt-8 max-w-5xl text-5xl sm:text-7xl lg:text-[5.5rem]">{children}</h2>
    </Reveal>
  );
}
