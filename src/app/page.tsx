
import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import Navbar from "./components/navbar";
import ScrollReveal from "./components/scroll-reveal";
import About from "./components/about";
import Skills from "./components/skills";
import Projects from "./components/projects";
import Experience from "./components/experience";
import Contact from "./components/contact";
import { profile } from "./data";

const technologies = ["React.js", "Next.js", "TypeScript", "Tailwind CSS"];

export default function Home() {
  return (
    <>
      <Navbar />
      <ScrollReveal />

      <main id="home">
        <section className="mx-auto grid min-h-[calc(100svh-81px)] max-w-7xl gap-10 px-6 pt-12 grid-cols-1 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:px-10">
          <div className="min-w-0 self-center md:pb-12">
            <p className="mb-6 inline-flex animate-rise items-center gap-3 rounded-full border border-border bg-background/70 px-4 py-2 text-sm font-semibold backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400" />
                <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              Open to work
            </p>
            <h1 className="font-display text-[26vw] font-extrabold leading-[0.85] tracking-tighter md:text-[clamp(6rem,12vw,10rem)]">
              <span className="block animate-rise">Carol</span>
              <span className="block animate-rise text-primary [animation-delay:150ms]">
                Ayman
              </span>
            </h1>

            <h2 className="mt-10 animate-rise [animation-delay:300ms] font-display text-xl font-bold sm:text-2xl md:text-3xl">
              Junior Frontend Developer (React / Next.js)
            </h2>
            <p className="mt-4 animate-rise [animation-delay:420ms] max-w-lg text-lg leading-8 text-secondary">
              I build modern, responsive, and user-friendly web experiences. I
              enjoy turning ideas into clean, functional interfaces.
            </p>

            <div className="mt-8 animate-rise [animation-delay:540ms] flex flex-wrap items-center gap-6">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-on-primary transition duration-200 hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-lg hover:shadow-primary/30 active:translate-y-0"
              >
                See my work
                <ArrowUpRight size={18} />
              </a>
              <a
                href={profile.cv}
                download="Carol-Ayman-Kamel-CV.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 px-7 py-4 font-semibold transition duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              >
                <Download size={18} />
                Download CV
              </a>
            </div>

            <div className="mt-10 animate-rise overflow-hidden border-t border-border pt-6 [animation-delay:660ms] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
              <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
                {[0, 1].map((copy) => (
                  <ul
                    key={copy}
                    aria-label="Technologies I work with"
                    aria-hidden={copy === 1}
                    className="flex gap-10 pr-10 font-display text-lg font-semibold"
                  >
                    {[...technologies, ...technologies].map((technology, i) => (
                      <li key={i} className="whitespace-nowrap">
                        {technology} <span className="ml-8 text-primary">✦</span>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[520px] self-end">
            <div className="absolute inset-x-0 bottom-0 h-[82%] origin-bottom animate-grow rounded-t-full bg-shape" />
            <Image
              src="/carol.png"
              alt="Carol Ayman smiling and holding up her graduation project"
              width={640}
              height={932}
              priority
              sizes="(min-width: 768px) 520px, 100vw"
              className="relative h-auto w-full animate-rise [animation-delay:400ms]"
            />
            <div className="absolute bottom-[18%] left-0 animate-float rounded-2xl bg-primary px-5 py-3 text-on-primary shadow-xl">
              <p className="font-display text-2xl font-extrabold">#2</p>
              <p className="text-xs font-medium">in my CS Department</p>
            </div>
          </div>
        </section>

        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
