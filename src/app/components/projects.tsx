import {
  ArrowUpRight,
  ChevronDown,
  KeyRound,
} from "lucide-react";
import { projects } from "../data";
import ProjectPreview from "./project-preview";
import SectionHeading from "./section-heading";

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="overflow-x-clip border-t border-border"
    >
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <SectionHeading
          id="projects-title"
          eyebrow="03 — Selected work"
          title="Things I've"
          accent="built."
        />

        <div className="timeline relative mt-12">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-5 w-1 -translate-x-1/2 rounded-full bg-border md:left-1/2"
          />
          <div
            aria-hidden="true"
            className="timeline-fill absolute inset-y-0 left-5 w-1 -translate-x-1/2 rounded-full bg-primary md:left-1/2"
          />

          <ol className="space-y-12 md:space-y-8">
            {projects.map((project, index) => {
              const {
                name,
                type,
                description,
                stats,
                stack,
                github,
                live,
                demoAccount,
              } = project;

              const onRight = index % 2 === 0;
              const number = String(index + 1).padStart(2, "0");

              return (
                <li
                  key={name}
                  className="relative grid grid-cols-1 pl-14 md:grid-cols-2 md:gap-24 md:pl-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-5 top-7 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-background bg-primary font-mono text-xs font-bold text-on-primary shadow-[0_0_0_5px] shadow-primary/20 md:left-1/2"
                  >
                    {number}
                  </span>

                  <p
                    aria-hidden="true"
                    className={`hidden pt-2 font-display text-7xl font-extrabold text-primary/15 md:row-start-1 md:block ${
                      onRight
                        ? "md:col-start-1 md:text-right"
                        : "md:col-start-2"
                    }`}
                  >
                    {number}
                  </p>

                  <article
                    data-reveal={onRight ? "right" : "left"}
                    className={`group min-w-0 rounded-3xl border border-border bg-background/80 p-3 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 sm:p-4 md:row-start-1 ${
                      onRight ? "md:col-start-2" : "md:col-start-1"
                    }`}
                  >
                    <ProjectPreview {...project} />

                    <div className="px-2 pb-1 pt-4">
                      <p className="text-xs font-semibold text-primary">
                        {type}
                      </p>

                      <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight">
                        {name}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-secondary">
                        {description}
                      </p>

                      {stats.length > 0 && (
                        <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {stats.map(({ value, label }) => (
                            <div
                              key={label}
                              className="rounded-xl bg-shape px-2 py-2 text-center"
                            >
                              <dd className="font-display text-lg font-extrabold">
                                {value}
                              </dd>
                              <dt className="text-[10px] font-medium text-secondary">
                                {label}
                              </dt>
                            </div>
                          ))}
                        </dl>
                      )}

                      <p className="mt-3 line-clamp-1 font-mono text-xs text-secondary">
                        {stack.join(" · ")}
                      </p>

                      {demoAccount && (
                        <details className="group/demo mt-3 rounded-xl border border-border px-3">
                          <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between text-xs font-semibold text-primary [&::-webkit-details-marker]:hidden">
                            <span className="flex items-center gap-2">
                              <KeyRound size={14} />
                              Demo account
                            </span>
                            <ChevronDown
                              size={14}
                              className="transition-transform group-open/demo:rotate-180"
                            />
                          </summary>

                          <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 border-t border-border py-3 text-xs">
                            <dt className="text-secondary">Email</dt>
                            <dd className="select-all break-all font-mono">
                              {demoAccount.email}
                            </dd>
                            <dt className="text-secondary">Password</dt>
                            <dd className="select-all break-all font-mono">
                              {demoAccount.password}
                            </dd>
                          </dl>
                        </details>
                      )}

                      <div className="mt-4 flex gap-2">
                        {live && (
                          <a
                            href={live}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-primary px-3 text-xs font-semibold text-on-primary transition hover:-translate-y-0.5 hover:bg-primary-hover sm:text-sm"
                          >
                            Live demo <ArrowUpRight size={15} />
                          </a>
                        )}

                        <a
                          href={github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full border border-border px-3 text-xs font-semibold transition hover:-translate-y-0.5 hover:border-primary hover:text-primary sm:text-sm"
                        >
                          Source code <ArrowUpRight size={15} />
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
