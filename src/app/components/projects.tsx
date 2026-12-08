import { ArrowUpRight } from "lucide-react";
import { projects } from "../data";
import ProjectPreview from "./project-preview";
import SectionHeading from "./section-heading";

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="overflow-x-clip border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <SectionHeading id="projects-title" eyebrow="03 — Selected work" title="Things I've" accent="built." />

        <div className="timeline relative mt-16">
          <div aria-hidden="true" className="absolute inset-y-0 left-5 w-1 -translate-x-1/2 rounded-full bg-border md:left-1/2" />
          <div aria-hidden="true" className="timeline-fill absolute inset-y-0 left-5 w-1 -translate-x-1/2 rounded-full bg-primary md:left-1/2" />

          <ol className="space-y-16 md:space-y-8">
          {projects.map((project, index) => {
            const { name, type, description, stats, stack, github, live } = project;
            const onRight = index % 2 === 0;
            const number = String(index + 1).padStart(2, "0");

            return (
              <li key={name} className="relative grid grid-cols-1 pl-14 md:grid-cols-2 md:gap-24 md:pl-0">
                <span
                  aria-hidden="true"
                  className="absolute left-5 top-8 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-4 border-background bg-primary font-mono text-sm font-bold text-on-primary shadow-[0_0_0_6px] shadow-primary/20 md:left-1/2"
                >
                  {number}
                </span>

                <p
                  aria-hidden="true"
                  className={`hidden pt-2 font-display text-8xl font-extrabold text-primary/15 md:row-start-1 md:block ${
                    onRight ? "md:col-start-1 md:text-right" : "md:col-start-2"
                  }`}
                >
                  {number}
                </p>

                <article
                  data-reveal={onRight ? "right" : "left"}
                  className={`group min-w-0 rounded-3xl border border-border bg-background/80 p-4 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 md:row-start-1 ${
                    onRight ? "md:col-start-2" : "md:col-start-1"
                  }`}
                >
                  <ProjectPreview {...project} />

                  <div className="px-2 pb-2 pt-5">
                    <p className="text-sm font-semibold text-primary">{type}</p>
                    <h3 className="mt-1 font-display text-3xl font-extrabold tracking-tight">{name}</h3>
                    <p className="mt-3 leading-7 text-secondary">{description}</p>

                    {stats.length > 0 && (
                      <dl className="mt-5 flex flex-wrap gap-2">
                        {stats.map(({ value, label }) => (
                          <div key={label} className="flex flex-col-reverse rounded-2xl bg-shape px-4 py-2">
                            <dt className="text-xs font-medium">{label}</dt>
                            <dd className="font-display text-xl font-extrabold">{value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    <ul aria-label="Tech stack" className="mt-5 flex flex-wrap gap-2">
                      {stack.map((item) => (
                        <li key={item} className="rounded-full border border-border px-3 py-1.5 font-mono text-xs">
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-3">
                      {live && (
                        <a href={live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-on-primary transition hover:-translate-y-0.5 hover:bg-primary-hover">
                          Live demo <ArrowUpRight size={16} />
                        </a>
                      )}
                      <a href={github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 hover:border-primary hover:text-primary">
                        Source code <ArrowUpRight size={16} />
                      </a>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
          </ol>
        </div>
      </div>
    </section>
  );
}
