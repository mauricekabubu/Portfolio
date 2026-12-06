"use client";

import { useMemo, useState } from "react";
import { Check, Clipboard, Maximize2, Minimize2, Terminal } from "lucide-react";
import { profile } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import { projectCaseStudies } from "@/data/projects";
import { getProductBySlug } from "@/data/products";

type EditorTab = "profile.py" | "skills.py" | "projects.py" | "mission.py";

const tabs: EditorTab[] = [
  "profile.py",
  "skills.py",
  "projects.py",
  "mission.py",
];

function quotedList(items: readonly string[], indent = "    ") {
  return items.map((item) => `${indent}${JSON.stringify(item)},`).join("\n");
}

export default function MauriceEditor() {
  const [activeTab, setActiveTab] = useState<EditorTab>("profile.py");
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [command, setCommand] = useState("");
  const [terminalLines, setTerminalLines] = useState<string[]>([
    "Type 'help' to explore the portfolio.",
  ]);

  const code = useMemo(() => {
    if (activeTab === "skills.py") {
      return `class TechnicalProfile:\n    \"\"\"Verified skills and working experience.\"\"\"\n\n    languages = [\n${quotedList(profile.languages)}\n    ]\n\n    backend = [\n${quotedList(profile.backend)}\n    ]\n\n    databases = [\n${quotedList(profile.databases)}\n    ]\n\n    tools = [\n${quotedList(profile.technologies)}\n    ]\n\ntechnical_profile = TechnicalProfile()\nprint(technical_profile.languages)`;
    }

    if (activeTab === "projects.py") {
      const names = projectCaseStudies.map(
        (project) => getProductBySlug(project.productSlug).name,
      );
      return `class EngineeringProjects:\n    \"\"\"Selected applications and engineering case studies.\"\"\"\n\n    projects = [\n${quotedList(names)}\n    ]\n\n    principle = \"Solve real problems with maintainable software\"\n\nprojects = EngineeringProjects()\nprint(projects.projects)`;
    }

    if (activeTab === "mission.py") {
      return `class Mission:\n    \"\"\"Professional interests and engineering philosophy.\"\"\"\n\n    mission = ${JSON.stringify(profile.tagline)}\n\n    interests = [\n${quotedList(profile.interests)}\n    ]\n\n    principle = (\n        \"Build practical systems, learn continuously, \"\n        \"and keep solutions understandable.\"\n    )\n\nprint(Mission().mission)`;
    }

    return `class MauriceKabubu:
    """Software developer, builder, and problem solver."""

    def __init__(self):
        self.name = ${JSON.stringify(profile.name)}
        self.role = ${JSON.stringify(profile.role)}
        self.education = {
            "degree": ${JSON.stringify(profile.education.degree)},
            "institution": ${JSON.stringify(profile.education.institution)},
            "status": ${JSON.stringify(profile.education.status)},
        }

    def introduce(self):
        return (
            f"I'm {self.name}, a {self.role} "
            "focused on practical software solutions."
        )

maurice = MauriceKabubu()
print(maurice.introduce())`;
  }, [activeTab]);

  const copyCode = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const runCommand = (rawCommand: string) => {
    const normalized = rawCommand.trim().toLowerCase();
    if (!normalized) return;

    const responses: Record<string, string[]> = {
      help: [
        "Available commands:",
        "about  skills  projects  education  certifications  contact",
      ],
      about: [profile.introduction],
      skills: [
        skillCategories
          .map((category) =>
            `${category.name}: ${category.skills.map((skill) => skill.name).join(", ")}`,
          )
          .join(" | "),
      ],
      projects: [
        projectCaseStudies
          .map((project) => project.productSlug)
          .join(", "),
      ],
      education: [
        `${profile.education.degree} — ${profile.education.institution} (${profile.education.status})`,
      ],
      certifications: [
        "AWS, Python Institute, Cisco and Microsoft certifications are listed as planned until earned.",
      ],
      contact: [
        `${profile.email} | ${profile.github}`,
      ],
    };

    setTerminalLines((previous) => [
      ...previous,
      `maurice@portfolio:~$ ${normalized}`,
      ...(responses[normalized] ?? [`Command not found: ${normalized}. Type 'help'.`]),
    ]);
    setCommand("");
  };

  return (
    <>
      {expanded && (
        <button
          type="button"
          aria-label="Close expanded code editor"
          className="fixed inset-0 z-[70] cursor-default bg-slate-950/70 backdrop-blur-sm"
          onClick={() => setExpanded(false)}
        />
      )}
      <div
        className={
          expanded
            ? "fixed inset-4 z-[71] flex flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#0B1120] shadow-2xl sm:inset-8"
            : "overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-xl shadow-slate-950/10 dark:border-slate-700 dark:bg-[#0B1120]"
        }
      >
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-[#111C2E]">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
            <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
            <span className="h-3 w-3 rounded-full bg-[#28C840]" />
          </div>
          <span className="hidden font-mono text-xs text-slate-500 sm:block">Maurice Kabubu / developer profile</span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={copyCode}
              aria-label="Copy current Python code"
              className="inline-flex h-9 items-center gap-2 rounded-lg px-3 text-xs font-semibold text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              {copied ? <Check size={15} /> : <Clipboard size={15} />}
              <span className="hidden sm:inline">{copied ? "Copied" : "Copy"}</span>
            </button>
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-label={expanded ? "Minimize code editor" : "Expand code editor"}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              {expanded ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
            </button>
          </div>
        </div>

        <div className="flex overflow-x-auto border-b border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-[#0D1728]" role="tablist" aria-label="Python profile files">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              onClick={() => setActiveTab(tab)}
              className={`shrink-0 border-r border-slate-200 px-4 py-3 font-mono text-xs transition-colors dark:border-slate-700 ${
                activeTab === tab
                  ? "border-t-2 border-t-blue-500 bg-white text-slate-900 dark:bg-[#0B1120] dark:text-white"
                  : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              <span className="mr-2 text-blue-500">Py</span>{tab}
            </button>
          ))}
        </div>

        <div className="max-h-[460px] overflow-auto p-4 font-mono text-[12px] leading-6 text-slate-700 sm:text-sm dark:text-slate-200">
          <pre className="min-w-[520px] whitespace-pre"><code>{code}</code></pre>
        </div>

        <div className="border-t border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-[#111C2E]">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <Terminal size={14} />
            maurice@portfolio:~
          </div>
          <div className="max-h-28 overflow-y-auto rounded-lg bg-slate-950 px-3 py-2 font-mono text-xs text-slate-300">
            {terminalLines.map((line, index) => (
              <div key={`${line}-${index}`} className={line.startsWith("maurice@") ? "mt-2 text-blue-300" : "mt-1"}>{line}</div>
            ))}
            <form
              className="mt-2 flex"
              onSubmit={(event) => {
                event.preventDefault();
                runCommand(command);
              }}
            >
              <label htmlFor="portfolio-terminal" className="text-blue-400">$</label>
              <input
                id="portfolio-terminal"
                value={command}
                onChange={(event) => setCommand(event.target.value)}
                placeholder="type a command"
                autoComplete="off"
                className="min-w-0 flex-1 border-0 bg-transparent px-2 text-slate-100 outline-none"
              />
            </form>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {["help", "about", "skills", "projects", "education", "contact"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => runCommand(item)}
                className="rounded-md border border-slate-200 px-2 py-1 font-mono text-[10px] text-slate-600 hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
