import { journey } from "../data";
import SectionHeading from "./section-heading";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <SectionHeading id="experience-title" eyebrow="04 — My journey" title="Experience &" accent="education." />

        <ol className="mt-14 border-l-2 border-border">
          {journey.map(({ date, kind, title, place, text }) => (
            <li data-reveal key={title} className="group relative grid gap-3 pb-12 pl-8 last:pb-0 md:grid-cols-[15rem_1fr]">
              <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-4 border-background bg-primary transition-transform group-hover:scale-150" />
              <div>
                <p className="font-mono text-sm">{date}</p>
                <p className="mt-1 text-sm font-semibold text-primary">{kind}</p>
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold">{title}</h3>
                <p className="mt-1 font-medium">{place}</p>
                <p className="mt-2 max-w-2xl leading-7 text-secondary">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}