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
    layout: "md:col-span-2 lg:col-span-4 border-primary bg-primary text-on-primary",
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
    layout: "lg:col-span-2 border-shape bg-shape",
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
    layout: "lg:col-span-2 border-border bg-background/75",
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
    layout: "lg:col-span-2 border-border bg-background/75",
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
    layout: "lg:col-span-2 border-border bg-background/75",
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
    layout: "md:col-span-2 lg:col-span-6 border-border bg-background/75",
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

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          {skillGroups.map(({ title, description, icon: Icon, layout, skills }, index) => {
            const featured = index === 0;

            return (
              <article
                data-reveal
                key={title}
                className={`rounded-3xl border p-7 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-primary/15 ${layout}`}
              >
                <Icon
                  size={featured ? 36 : 28}
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className={featured ? "" : "text-primary"}
                />
                <h3 className={`mt-5 font-display font-extrabold ${featured ? "text-3xl" : "text-xl"}`}>
                  {title}
                </h3>
                <p className={`mt-2 text-sm leading-6 ${featured ? "" : "text-secondary"}`}>
                  {description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li
                      key={skill}
                      className={`rounded-full font-semibold transition-colors ${
                        featured
                          ? "bg-on-primary px-4 py-2 text-sm text-primary"
                          : "border border-border bg-background px-3 py-1.5 text-xs hover:border-primary hover:bg-primary hover:text-on-primary"
                      }`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}