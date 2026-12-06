
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Lightbulb,
  Rocket,
} from "lucide-react";

const principles = [
  {
    icon: Lightbulb,
    title: "Problem-solving",
    description:
      "Understanding real challenges and finding practical ways technology can solve them.",
  },
  {
    icon: Code2,
    title: "Engineering",
    description:
      "Building useful applications, reliable backend systems and solutions that work.",
  },
  {
    icon: Rocket,
    title: "Continuous growth",
    description:
      "Exploring emerging technologies and constantly improving my engineering skills.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-[#E4E7EC] bg-white py-24 dark:border-[#263449] dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* SECTION INTRO */}
        <div className="mb-14">
          <p className="mb-4 font-mono text-sm font-semibold tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
            THE PERSON BEHIND THE CODE
          </p>

          <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            More than writing code.
            <span className="block text-[#2563EB] dark:text-[#60A5FA]">
              Building solutions.
            </span>
          </h2>
        </div>

        <div className="grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr]">

          {/* LEFT: PERSONAL BRAND */}
          <div>
            <div className="relative overflow-hidden rounded-2xl border border-[#E4E7EC] bg-[#101828] p-8 text-white dark:border-[#263449] dark:bg-[#111C2E] sm:p-10">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-500/20 blur-3xl" />

              <div className="relative">
                <p className="font-mono text-xs tracking-widest text-blue-300">
                  SOFTWARE DEVELOPER
                </p>

                <div
                  className="my-10 flex h-24 w-24 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/10"
                  aria-label="Maurice Kabubu initials"
                >
                  <span
                    aria-hidden="true"
                    className="text-4xl font-extrabold tracking-tight text-blue-300"
                  >
                    MK.
                  </span>
                </div>

                <h3 className="text-3xl font-extrabold tracking-tight">
                  Maurice Kabubu
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-7 text-slate-300">
                  Building software products, digital experiences and
                  technology-driven solutions.
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {["Software Development", "Backend Engineering", "AI & Cloud"].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs text-slate-200"
                      >
                        {item}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: ABOUT COPY */}
          <div>
            <p className="text-lg leading-9 text-[#344054] dark:text-[#CBD5E1]">
              I&apos;m Maurice Kabubu, a software developer interested in
              building technology that addresses practical problems.
              My work focuses on developing web applications, backend
              systems, business software and AI-powered solutions.
            </p>

            <p className="mt-6 text-base leading-8 text-[#667085] dark:text-[#94A3B8]">
              I enjoy taking ideas from concept to implementation —
              understanding the problem, designing the system, writing
              the code and turning it into something people can actually
              use. I&apos;m particularly interested in Python, Django,
              backend engineering, artificial intelligence, cloud
              computing and data-driven applications.
            </p>

            <p className="mt-6 text-base leading-8 text-[#667085] dark:text-[#94A3B8]">
              Beyond building software, I believe in continuous learning,
              collaboration and using technology to create meaningful
              opportunities. I&apos;m open to interesting projects,
              professional opportunities and collaborations.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/clients#contact"
                className="inline-flex items-center gap-3 rounded-lg bg-[#2563EB] px-6 py-4 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-[#1D4ED8]"
              >
                Let&apos;s Connect
                <ArrowUpRight size={17} />
              </Link>

              <Link
                href="https://github.com/mauricekabubu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#D0D5DD] px-6 py-4 text-sm font-semibold text-[#344054] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#344054] dark:text-[#CBD5E1] dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA]"
              >
                Explore My Work
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>

        {/* WORKING PRINCIPLES */}
        <div className="mt-24 border-t border-[#E4E7EC] pt-14 dark:border-[#263449]">
          <div className="mb-10 max-w-xl">
            <p className="mb-3 font-mono text-xs font-semibold tracking-widest text-[#2563EB] dark:text-[#60A5FA]">
              HOW I APPROACH MY WORK
            </p>

            <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
              The thinking behind what I build.
            </h3>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {principles.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#E4E7EC] bg-[#F8FAFC] p-7 transition-colors hover:border-[#2563EB]/40 dark:border-[#263449] dark:bg-[#111C2E] dark:hover:border-[#60A5FA]/40"
              >
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] dark:bg-blue-500/10 dark:text-[#60A5FA]">
                  <Icon size={22} aria-hidden="true" />
                </div>

                <h4 className="text-lg font-bold">{title}</h4>

                <p className="mt-3 text-sm leading-7 text-[#667085] dark:text-[#94A3B8]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
