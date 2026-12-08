const details = [
  {
    title: "Frontend",
    text: "I enjoy working with React, Next.js, and TypeScript, turning ideas into responsive interfaces and building reusable components with attention to detail.",
  },
  {
    title: "The bigger picture",
    text: "My background in backend development helps me connect APIs and build complete user experiences.",
  },
  {
    title: "Always learning",
    text: "I’m always curious, always learning, and excited to grow as a developer.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="border-t border-border"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          01 — Get to know me
        </p>
        <h2
          data-reveal
          id="about-title"
          className="mt-5 font-display text-5xl font-extrabold tracking-tight sm:text-7xl"
        >
          A little about <span className="text-primary">me.</span>
        </h2>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <div data-reveal className="flex items-center rounded-3xl bg-shape p-8 md:col-span-2 md:row-span-2 lg:p-12">
            <p className="font-display text-2xl font-semibold leading-snug sm:text-4xl sm:leading-tight">
              I&apos;m a Computer Science graduate with a passion for frontend
              development and creating web experiences that are both functional
              and enjoyable to use.
            </p>
          </div>

          <div data-reveal className="rounded-3xl bg-primary p-8 text-on-primary">
            <p className="font-display text-7xl font-extrabold">#2</p>
            <p className="mt-2 font-medium">Ranked in my CS Department</p>
          </div>

          <div data-reveal className="rounded-3xl border border-border p-8">
            <p className="font-display text-5xl font-extrabold text-primary">
              2026
            </p>
            <p className="mt-2 font-medium">CS &amp; AI Graduate · GPA 3.85/4.0</p>
          </div>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {details.map(({ title, text }) => (
            <div data-reveal key={title} className="border-t-2 border-primary pt-5">
              <h3 className="font-display text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-7 text-secondary">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
