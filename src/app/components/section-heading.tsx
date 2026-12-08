export default function SectionHeading({
  id,
  eyebrow,
  title,
  accent,
}: {
  id: string;
  eyebrow: string;
  title: string;
  accent: string;
}) {
  return (
    <div data-reveal>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-5 font-display text-5xl font-extrabold tracking-tight sm:text-7xl"
      >
        {title} <span className="text-primary">{accent}</span>
      </h2>
    </div>
  );
}
