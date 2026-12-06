
import {
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  GitBranch,
  Layers3,
  Server,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Category = {
  title: string;
  description: string;
  icon: LucideIcon;
  technologies: string[];
  learning?: boolean;
  developing?: string[];
};
const categories: Category[] = [
  {
    title: "Programming Languages",
    description: "Languages I use to build applications and solve problems.",
    icon: Code2,
    technologies: ["Python", "Java", "JavaScript", "C", "C++","TypeScript"],
  },
  {
    title: "Backend Engineering",
    description: "Building application logic, APIs and server-side systems.",
    icon: Server,
    technologies: ["Django", "Django REST Framework", "REST APIs", "Flask", "FastApi"],
  },
  {
    title: "Frontend Development",
    description: "Building responsive interfaces for web applications.",
    icon: Layers3,
    technologies: ["Next.js", "React", "Tailwind CSS","Bootstrap CSS"],
  },
  {
    title: "Databases",
    description: "Working with relational databases and data persistence.",
    icon: Database,
    technologies: ["PostgreSQL", "SQLite", "MySQL"],
  },
  {
    title: "Cloud & DevOps",
    description: "Expanding into cloud infrastructure and deployment.",
    icon: Cloud,
    technologies: ["AWS", "Cloud Computing"],
    learning: true,
  },
  {
    title: "Data & Artificial Intelligence",
    description: "Exploring intelligent applications and data-driven systems.",
    icon: BrainCircuit,
    technologies: [
      "AI Integrations",
      "Data Analysis",
      "Machine Learning",
    ],
    developing: ["Data Analysis", "Machine Learning"],
  },
  {
    title: "Developer Tools",
    description: "Tools used in development and collaboration.",
    icon: GitBranch,
    technologies: ["Git", "GitHub", "VS Code", "Postman"],
  },
];

export default function TechStack() {
  return (
    <section
      id="tech-stack"
      className="scroll-mt-24 border-t border-[#E4E7EC] bg-white py-24 dark:border-[#263449] dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* SECTION INTRO */}
        <div className="mb-14 max-w-2xl">
          <p className="mb-4 font-mono text-sm font-semibold tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
            TECHNOLOGY & ENGINEERING
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            My Tech Stack
          </h2>

          <p className="mt-5 text-base leading-8 text-[#667085] dark:text-[#94A3B8]">
            The technologies, frameworks and tools I use to build software,
            develop backend systems and explore emerging areas of technology.
          </p>
        </div>

        {/* TECHNOLOGY CATEGORIES */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <article
                key={category.title}
                className="rounded-2xl border border-[#E4E7EC] bg-[#F8FAFC] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-lg hover:shadow-slate-900/5 dark:border-[#263449] dark:bg-[#111C2E] dark:hover:border-[#60A5FA]/40"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] dark:bg-blue-500/10 dark:text-[#60A5FA]">
                    <Icon size={22} />
                  </div>

                  {category.learning && (
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-[11px] font-semibold text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">
                      Learning
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold">
                  {category.title}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-6 text-[#667085] dark:text-[#94A3B8]">
                  {category.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.technologies.map((technology) => {
                    const isDeveloping =
                      category.developing?.includes(technology);

                    return (
                      <span
                        key={technology}
                        className="rounded-lg border border-[#E4E7EC] bg-white px-3 py-2 text-xs font-medium text-[#344054] dark:border-[#344054] dark:bg-[#172338] dark:text-[#CBD5E1]"
                      >
                        {technology}
                        {isDeveloping && (
                            <span className="ml-1 text-[#D97706]">(Developing)</span>
                        )}
                      </span>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>

        {/* NOTE */}
        <p className="mt-8 text-sm text-[#667085] dark:text-[#94A3B8]">
          <span className="font-semibold text-[#344054] dark:text-[#CBD5E1]">
            Current learning:
          </span>{" "}
          AWS cloud fundamentals, data analysis and machine learning.
        </p>

      </div>
    </section>
  );
}
