import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  GitBranch,
  GraduationCap,
  Mail,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Contact from "@/components/sections/Contact";
import MauriceEditor from "@/components/recruiters/MauriceEditor";
import RecruiterProjects from "@/components/recruiters/RecruiterProjects";
import { skillCategories } from "@/data/skills";
import { education } from "@/data/education";
import { certifications } from "@/data/certifications";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Software Developer Profile",
  description:
    "Maurice Kabubu's backend engineering, AI, cloud and software development profile, projects and qualifications.",
};

export default function RecruitersPage() {
  const hasCV = existsSync(
    join(process.cwd(), "public", "documents", "Maurice-Kabubu-CV.pdf"),
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <main>
        <Navbar />

        <section
          id="overview"
          className="relative scroll-mt-24 overflow-hidden border-b border-border px-6 py-16 sm:py-20 lg:px-10 lg:py-24"
        >
          <div className="pointer-events-none absolute -left-32 top-12 h-80 w-80 rounded-full bg-blue-500/10 blur-[100px]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
            <div>
              <p className="mb-5 font-mono text-xs font-bold tracking-[0.18em] text-accent">
                MAURICE KABUBU · COMPUTER SCIENCE
              </p>
              <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                Software Developer
                <span className="block text-accent">
                  Backend Engineering · AI &amp; Cloud
                </span>
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-text-muted sm:text-lg">
                {profile.introduction}
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/recruiters#projects"
                  className="inline-flex items-center gap-3 rounded-lg bg-accent px-5 py-3.5 text-sm font-semibold text-white hover:bg-accent-hover"
                >
                  Explore projects
                  <ArrowUpRight size={17} />
                </Link>
                {hasCV ? (
                  <a
                    href="/documents/Maurice-Kabubu-CV.pdf"
                    download="Maurice-Kabubu-CV.pdf"
                    className="inline-flex items-center gap-3 rounded-lg border border-border-strong bg-surface px-5 py-3.5 text-sm font-semibold"
                  >
                    Download CV
                    <ArrowDown size={17} />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-3 rounded-lg border border-border-strong bg-surface px-5 py-3.5 text-sm font-semibold text-text-muted">
                    CV not yet added
                  </span>
                )}
                <Link
                  href="/recruiters#contact"
                  className="inline-flex items-center gap-3 rounded-lg border border-border-strong bg-surface px-5 py-3.5 text-sm font-semibold"
                >
                  Contact
                  <ArrowUpRight size={17} />
                </Link>
              </div>
              <div className="mt-7 flex flex-wrap gap-4">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-text-secondary hover:text-accent"
                >
                  <GitBranch size={17} />
                  GitHub
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-text-secondary hover:text-accent"
                >
                  <Mail size={17} />
                  Email
                </a>
              </div>
            </div>

            <div className="relative hidden min-h-[430px] items-center justify-center overflow-hidden rounded-3xl border border-border bg-surface-secondary lg:flex">
              <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] [background-size:32px_32px]" />
              <div className="relative w-[72%] rotate-[-4deg] rounded-2xl border border-slate-700 bg-[#0B1120] p-5 font-mono text-xs leading-7 text-slate-300 shadow-2xl">
                <p><span className="text-violet-400">class</span> <span className="text-blue-300">MauriceKabubu</span>:</p>
                <p className="pl-4"><span className="text-violet-400">def</span> <span className="text-emerald-300">build</span>(problem):</p>
                <p className="pl-8">solution = <span className="text-amber-300">Backend</span>()</p>
                <p className="pl-8">solution.add(<span className="text-emerald-300">&quot;Python&quot;</span>)</p>
                <p className="pl-8">solution.deploy(<span className="text-emerald-300">&quot;Cloud&quot;</span>)</p>
                <p className="pl-8"><span className="text-violet-400">return</span> solution</p>
              </div>
            </div>
          </div>
        </section>

        <section
          className="border-b border-border px-6 py-16 lg:px-10"
          aria-label="Interactive Python profile"
        >
          <div className="mx-auto max-w-7xl">
            <MauriceEditor />
          </div>
        </section>

        <section
          id="skills"
          className="scroll-mt-24 border-b border-border px-6 py-20 lg:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <p className="mb-4 font-mono text-sm font-bold tracking-wider text-accent">
              TECHNICAL SKILLS
            </p>
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Tools and technologies
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {skillCategories.map((category) => (
                <article
                  key={category.name}
                  className="rounded-2xl border border-border bg-surface p-6 transition-all hover:-translate-y-1 hover:border-accent/40"
                >
                  <h3 className="text-lg font-bold">{category.name}</h3>
                  <div className="mt-5 space-y-3">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-center justify-between gap-3"
                      >
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[10px] font-semibold text-accent">
                          {skill.proficiency}
                        </span>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <RecruiterProjects />

        <section
          id="education"
          className="scroll-mt-24 border-b border-border px-6 py-20 lg:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <p className="mb-4 font-mono text-sm font-bold tracking-wider text-accent">
              EDUCATION
            </p>
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Academic background
            </h2>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {education.map((item) => (
                <article
                  key={item.institution}
                  className="rounded-2xl border border-border bg-surface p-7"
                >
                  <GraduationCap className="text-accent" size={24} />
                  <h3 className="mt-5 text-xl font-bold">{item.institution}</h3>
                  <p className="mt-3 text-sm leading-7 text-text-muted">
                    {item.qualification}
                  </p>
                  {"status" in item && (
                    <span className="mt-5 inline-block rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">
                      {item.status}
                    </span>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="certifications"
          className="scroll-mt-24 border-b border-border px-6 py-20 lg:px-10"
        >
          <div className="mx-auto max-w-7xl">
            <p className="mb-4 font-mono text-sm font-bold tracking-wider text-accent">
              CERTIFICATIONS
            </p>
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Professional development
            </h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {certifications.map((certificate) => (
                <article
                  key={certificate.name}
                  className="rounded-2xl border border-border bg-surface p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <CalendarDays className="text-accent" size={22} />
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-[10px] font-semibold text-amber-800 dark:bg-amber-500/10 dark:text-amber-300">
                      {certificate.status}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold">{certificate.name}</h3>
                  <p className="mt-2 text-sm text-text-muted">
                    {certificate.issuer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="cv"
          className="scroll-mt-24 border-b border-border px-6 py-20 lg:px-10"
        >
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 rounded-2xl bg-surface-secondary p-8 md:flex-row md:items-center sm:p-10">
            <div>
              <p className="font-mono text-xs font-bold tracking-wider text-accent">
                CURRICULUM VITAE
              </p>
              <h2 className="mt-3 text-2xl font-bold">
                Professional experience and qualifications
              </h2>
              <p className="mt-3 text-sm text-text-muted">
                {hasCV
                  ? "Download a copy of my current CV."
                  : "A CV PDF has not been added to public/documents yet."}
              </p>
            </div>
            {hasCV ? (
              <a
                href="/documents/Maurice-Kabubu-CV.pdf"
                download="Maurice-Kabubu-CV.pdf"
                className="inline-flex w-fit items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-white"
              >
                <ArrowDown size={17} />
                Download CV
              </a>
            ) : (
              <span className="inline-flex w-fit items-center gap-2 rounded-lg border border-border-strong px-5 py-3 text-sm font-semibold text-text-muted">
                CV not yet added
              </span>
            )}
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </div>
  );
}
