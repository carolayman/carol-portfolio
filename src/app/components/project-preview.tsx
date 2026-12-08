"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Expand, Ticket, X } from "lucide-react";
import type { Project } from "../data";

const arrow =
  "pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-sm transition hover:bg-white sm:h-9 sm:w-9";

export default function ProjectPreview({ name, live, image, screenshots, visual, github }: Project) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);

  const shots = screenshots?.length ? screenshots : image ? [image] : [];
  const many = shots.length > 1;
  const move = (step: number) => setActive((current) => (current + step + shots.length) % shots.length);

  const controls = many && (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between rounded-b-[inherit] bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10">
      <span className="text-xs font-medium text-white">
        {active + 1} / {shots.length}
      </span>

      <div className="flex items-center gap-2">
        <button type="button" onClick={() => move(-1)} aria-label="Previous screenshot" className={arrow}>
          <ArrowLeft size={16} />
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Next screenshot" className={arrow}>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background">
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 min-w-0 truncate font-mono text-xs text-secondary">
          {(live ?? github).replace("https://", "").replace(/\/$/, "")}
        </span>
      </div>

      {shots.length > 0 ? (
        <>
          <div className="relative">
          {/* Click the screenshot to see it large */}
          <button
            type="button"
            onClick={() => dialog.current?.showModal()}
            aria-label={`Enlarge ${name} screenshot ${active + 1}`}
            className="relative block aspect-[2.13/1] w-full overflow-hidden bg-shape"
          >
            <span className="absolute inset-0 flex items-center justify-center font-display text-3xl font-extrabold text-primary">
              {name}
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shots[active]} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
            <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white">
              <Expand size={16} />
            </span>
          </button>
          {controls}
          </div>

          <dialog
            ref={dialog}
            aria-label={`${name} screenshots`}
            onClick={(event) => event.target === dialog.current && dialog.current?.close()}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") move(-1);
              if (event.key === "ArrowRight") move(1);
            }}
            className="m-auto w-[min(95vw,75rem)] rounded-3xl border border-border bg-background p-3 text-foreground backdrop:bg-black/80"
          >
            <div className="flex items-center justify-between gap-3 pb-2 pl-2">
              <p className="font-display text-xl font-bold">{name}</p>
              <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="flex h-11 w-11 items-center justify-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary">
                <X size={20} />
              </button>
            </div>
            <div className="relative rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={shots[active]}
              alt={`${name} screenshot ${active + 1}`}
              loading="lazy"
              className="max-h-[70vh] block w-full rounded-2xl object-contain"
            />
              {controls}
            </div>
          </dialog>
        </>
      ) : (
        <a
          href={live ?? github}
          target="_blank"
          rel="noreferrer"
          aria-label={live ? `Open ${name} live demo` : `Open ${name} on GitHub`}
          className="group/preview relative block aspect-[16/10] overflow-hidden bg-shape"
        >
          {!visual && (
            <span className="absolute inset-0 flex items-center justify-center font-display text-3xl font-extrabold text-primary">
              {name}
            </span>
          )}

          {visual === "tickets" && (
            <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
              {["-rotate-6", "rotate-6 [animation-delay:-2s]"].map((tilt) => (
                <span key={tilt} className={`-mx-4 animate-float ${tilt}`}>
                  <span className="flex h-24 w-36 overflow-hidden rounded-2xl bg-primary text-on-primary shadow-xl sm:h-32 sm:w-56">
                    <span className="flex flex-1 flex-col justify-between p-4">
                      <Ticket size={24} />
                      <span className="font-display text-lg font-extrabold">Ticketaya</span>
                    </span>
                    <span className="w-12 border-l-2 border-dashed border-on-primary/60" />
                  </span>
                </span>
              ))}
            </span>
          )}

          {visual === "video" && (
            <span aria-hidden="true" className="absolute inset-0 flex items-end justify-center gap-1.5 p-8">
              {[35, 60, 45, 90, 70, 30, 55, 100, 65, 40, 80, 50, 75, 35].map((height, i) => (
                <span
                  key={i}
                  className="flex-1 origin-bottom animate-wave rounded-t-md bg-primary"
                  style={{ height: `${height}%`, animationDelay: `${i * -0.2}s` }}
                />
              ))}
            </span>
          )}

          <span className="absolute inset-0 flex items-center justify-center bg-primary/60 opacity-0 transition-opacity group-hover/preview:opacity-100 group-focus-visible/preview:opacity-100">
            <span className="inline-flex items-center gap-2 rounded-full bg-on-primary px-5 py-3 text-sm font-semibold text-primary">
              {live ? "Open live demo" : "View on GitHub"} <ArrowUpRight size={16} />
            </span>
          </span>
        </a>
      )}
    </div>
  );
}