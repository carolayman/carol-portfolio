"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Ticket } from "lucide-react";
import type { Project } from "../data";

const SITE_WIDTH = 1280;

export default function ProjectPreview({ name, live, image, visual, github }: Project) {
  const frame = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useEffect(() => {
    if (!frame.current) return;
    const observer = new ResizeObserver(([entry]) =>
      setScale(entry.contentRect.width / SITE_WIDTH),
    );
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background">
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 min-w-0 truncate font-mono text-xs text-secondary">
          {(live ?? github).replace("https://", "").replace(/\/$/, "")}
        </span>
        {live && (
          <span className="ml-auto flex items-center gap-1.5 text-xs font-semibold">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            Live
          </span>
        )}
      </div>

      <div ref={frame} className="relative aspect-[16/10] overflow-hidden bg-shape">
        <p className="absolute inset-0 flex items-center justify-center font-display text-3xl font-extrabold text-primary">
          {visual ? "" : name}
        </p>

        {image ? (
          <img
            src={image}
            alt={`${name} screenshot`}
            className="absolute inset-0 h-full w-full object-cover object-top transition-[object-position] duration-[4000ms] group-hover:object-bottom"
          />
        ) : (
          live &&
          scale > 0 && (
            <iframe
              src={live}
              title={`${name} live preview`}
              loading="lazy"
              tabIndex={-1}
              sandbox="allow-scripts allow-same-origin"
              className="pointer-events-none absolute left-0 top-0 h-[800px] w-[1280px] origin-top-left border-0"
              style={{ transform: `scale(${scale})` }}
            />
          )
        )}

        {visual === "tickets" && (
          <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
            {["-rotate-6", "rotate-6 [animation-delay:-2s]"].map((tilt) => (
              <div key={tilt} className={`-mx-4 animate-float ${tilt}`}>
                <div className="flex h-24 w-36 overflow-hidden rounded-2xl bg-primary text-on-primary shadow-xl sm:h-32 sm:w-56">
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <Ticket size={24} />
                    <p className="font-display text-lg font-extrabold">Ticketaya</p>
                  </div>
                  <div className="w-12 border-l-2 border-dashed border-on-primary/60" />
                </div>
              </div>
            ))}
          </div>
        )}

        {visual === "video" && (
          <div aria-hidden="true" className="absolute inset-0 flex items-end justify-center gap-1.5 p-8">
            {[35, 60, 45, 90, 70, 30, 55, 100, 65, 40, 80, 50, 75, 35].map((height, i) => (
              <span
                key={i}
                className="flex-1 origin-bottom animate-wave rounded-t-md bg-primary"
                style={{ height: `${height}%`, animationDelay: `${i * -0.2}s` }}
              />
            ))}
          </div>
        )}

        <a
          href={live ?? github}
          target="_blank"
          rel="noreferrer"
          aria-label={live ? `Open ${name} live demo` : `Open ${name} on GitHub`}
          className="absolute inset-0 flex items-center justify-center bg-primary/0 transition-colors hover:bg-primary/60 focus-visible:bg-primary/60 [&>span]:opacity-0 hover:[&>span]:opacity-100 focus-visible:[&>span]:opacity-100"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-on-primary px-5 py-3 text-sm font-semibold text-primary transition-opacity">
            {live ? "Open live demo" : "View on GitHub"} <ArrowUpRight size={16} />
          </span>
        </a>
      </div>
    </div>
  );
}
