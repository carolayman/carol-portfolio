"use client";

import { useState } from "react";
import {
  Code2,
  Server,
  Database,
  BrainCircuit,
  Laptop,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    title: "Frontend Development",
    description: "Building responsive and interactive web applications.",
    icon: Code2,
    tab: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "JavaScript ES6+",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "React Hooks",
      "Context API",
      "React Query",
      "React Router",
      "React Hook Form",
      "Zod",
      "Responsive Web Design",
    ],
  },
  {
    title: "Backend Development",
    description: "Developing server-side applications and RESTful APIs.",
    icon: Server,
    tab: "Backend",
    skills: [
      "Python",
      "Django",
      "Django REST Framework",
      "REST APIs",
      "JWT Authentication",
      "NextAuth",
    ],
  },
  {
    title: "Databases",
    description: "Working with relational databases and SQL.",
    icon: Database,
    tab: "Databases",
    skills: [
      "SQL",
      "MySQL",
      "SQL Server",
      "Oracle",
      "PL/SQL",
      "Database Design",
      "Normalization",
      "Query Optimization",
    ],
  },
  {
    title: "AI & Data Science",
    description: "Exploring data science, machine learning, and deep learning.",
    icon: BrainCircuit,
    tab: "AI & Data",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "PyTorch",
      "Data Analysis",
      "Video Summarization",
    ],
  },
  {
    title: "Programming & CS Fundamentals",
    description: "Core programming concepts and problem-solving foundations.",
    icon: Laptop,
    tab: "CS Basics",
    skills: [
      "C",
      "C++",
      "Java",
      "Object-Oriented Programming",
      "Data Structures & Algorithms",
      "Software Engineering",
    ],
  },
  {
    title: "Tools & Workflow",
    description: "Tools I use for development, testing, and collaboration.",
    icon: Wrench,
    tab: "Tools",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "Vercel",
      "Jupyter Notebook",
    ],
  },
];

export default function Skills() {
  const [active, setActive] = useState(0);
  const { title, description, icon: Icon, skills } = skillGroups[active];

  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          02 — What I work with
        </p>
        <h2 id="skills-title" className="mt-5 font-display text-5xl font-extrabold tracking-tight sm:text-7xl">
          My <span className="text-primary">toolkit.</span>
        </h2>
        <p className="mt-5 max-w-xl text-lg leading-8 text-secondary">
          A combination of technologies, tools, and computer science
          fundamentals I use across different areas of software development.
        </p>

        <div role="group" aria-label="Skill categories" className="mt-10 flex flex-wrap gap-2">
          {skillGroups.map((group, index) => (
            <button
              key={group.tab}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={active === index}
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition duration-300 ${
                active === index
                  ? "border-primary bg-primary text-on-primary shadow-lg shadow-primary/30"
                  : "border-border bg-background/70 backdrop-blur-md hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              }`}
            >
              <group.icon size={17} aria-hidden="true" />
              {group.tab}
            </button>
          ))}
        </div>

        <div data-reveal className="mt-5">
          <div key={title} className="grid animate-rise grid-cols-1 gap-4 lg:grid-cols-[1fr_2fr]">
            <div className="relative overflow-hidden rounded-3xl bg-primary p-8 text-on-primary lg:min-h-80">
              <Icon size={36} strokeWidth={1.6} aria-hidden="true" />
              <h3 className="mt-6 font-display text-3xl font-extrabold">{title}</h3>
              <p className="mt-3 leading-7">{description}</p>
              <Icon size={190} strokeWidth={0.8} aria-hidden="true" className="absolute -bottom-10 -right-8 opacity-15" />
            </div>

            <ul className="grid grid-cols-2 content-start gap-3 rounded-3xl border border-border bg-background/70 p-5 backdrop-blur-md sm:grid-cols-3 sm:p-8">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-3 rounded-2xl bg-shape px-4 py-4 text-sm font-semibold transition hover:-translate-y-1 hover:bg-primary hover:text-on-primary"
                >
                  <span aria-hidden="true">✦</span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}