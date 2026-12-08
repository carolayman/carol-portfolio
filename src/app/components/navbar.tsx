"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { profile } from "../data";
import ThemeToggle from "./theme-toggle";

const navLinks = ["About", "Skills", "Projects", "Experience", "Contact"];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    function update() {
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      const current = navLinks.filter((label) => {
        const section = document.getElementById(label.toLowerCase());
        return section && section.getBoundingClientRect().top <= window.innerHeight * 0.35;
      });
      setActive(atBottom ? "Contact" : (current.at(-1) ?? ""));
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  const links = navLinks.map((label) => (
    <a
      key={label}
      href={`#${label.toLowerCase()}`}
      onClick={() => setIsOpen(false)}
      aria-current={active === label ? "location" : undefined}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
        active === label
          ? "bg-primary text-on-primary"
          : "text-secondary hover:bg-shape hover:text-foreground"
      }`}
    >
      {label}
    </a>
  ));

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-10">
      <nav className="relative mx-auto flex h-16 max-w-[80rem] items-center justify-between rounded-full border border-border bg-background/80 pl-6 pr-3 shadow-lg shadow-primary/10 backdrop-blur-xl md:grid md:grid-cols-[1fr_auto_1fr]">
        <a href="#home" className="font-display text-2xl font-extrabold">
          Carol<span className="text-primary">.</span>
        </a>

        <div className="hidden gap-1 md:flex">{links}</div>

        <div className="flex items-center justify-end gap-2">
          <ThemeToggle />
          <a
            href={profile.cv}
            download
            aria-label="Download CV"
            className="group hidden h-10 items-center gap-3 rounded-full border border-primary p-1 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-on-primary md:inline-flex lg:pl-4"
          >
            <span className="hidden lg:inline">Resume</span>
            <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-primary text-on-primary transition-colors group-hover:bg-on-primary group-hover:text-primary">
              <Download size={15} className="transition-transform group-hover:translate-y-0.5" />
            </span>
          </a>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors hover:border-primary hover:bg-shape md:hidden"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div aria-hidden="true" className="absolute inset-x-8 -bottom-px h-[3px] motion-reduce:hidden">
          <div className="scroll-progress" />
        </div>
      </nav>

      {isOpen && (
        <div className="absolute inset-x-4 top-full mt-2 flex animate-rise flex-col gap-1 rounded-3xl border border-border bg-background p-3 shadow-2xl sm:inset-x-6 md:hidden">
          {links}
          <a
            href={profile.cv}
            download
            onClick={() => setIsOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-on-primary"
          >
            <Download size={16} /> Download CV
          </a>
        </div>
      )}
    </header>
  );
}