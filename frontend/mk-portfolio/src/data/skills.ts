export type SkillProficiency =
  | "Proficient"
  | "Intermediate"
  | "Familiar"
  | "Currently Learning";

export type Skill = {
  name: string;
  proficiency: SkillProficiency;
};

export type SkillCategory = {
  name: string;
  skills: readonly Skill[];
};

export const skillCategories = [
  {
    name: "Programming",
    skills: [
      { name: "Python", proficiency: "Proficient" },
      { name: "Java", proficiency: "Intermediate" },
      { name: "SQL", proficiency: "Intermediate" },
      { name: "JavaScript", proficiency: "Intermediate" },
      { name: "TypeScript", proficiency: "Intermediate" },
    ],
  },
  {
    name: "Backend",
    skills: [
      { name: "Django", proficiency: "Proficient" },
      { name: "Django REST Framework", proficiency: "Intermediate" },
      { name: "REST APIs", proficiency: "Intermediate" },
      { name: "Authentication", proficiency: "Intermediate" },
      { name: "Flask", proficiency: "Intermediate" },
    ],
  },
  {
    name: "Databases",
    skills: [
      { name: "PostgreSQL", proficiency: "Intermediate" },
      { name: "MySQL", proficiency: "Intermediate" },
      { name: "SQLite", proficiency: "Intermediate" },
    ],
  },
  {
    name: "Cloud & DevOps",
    skills: [
      { name: "AWS", proficiency: "Currently Learning" },
      { name: "Docker", proficiency: "Intermediate" },
      { name: "Git", proficiency: "Proficient" },
      { name: "GitHub", proficiency: "Proficient" },
    ],
  },
  {
    name: "AI & Automation",
    skills: [
      { name: "LLM Integration", proficiency: "Intermediate" },
      { name: "AI Agents", proficiency: "Intermediate" },
      { name: "Python Automation", proficiency: "Intermediate" },
    ],
  },
  {
    name: "Frontend Integration",
    skills: [
      { name: "HTML", proficiency: "Proficient" },
      { name: "CSS", proficiency: "Proficient" },
      { name: "Next.js", proficiency: "Intermediate" },
    ],
  },
] as const satisfies readonly SkillCategory[];
