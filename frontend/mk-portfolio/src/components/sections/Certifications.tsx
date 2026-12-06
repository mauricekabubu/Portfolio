import {
  Blocks,
  Cloud,
  Code2,
  Network,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type CertificationStatus = "Planned" | "In Progress" | "Completed";

type Certification = {
  name: string;
  provider: string;
  category: string;
  icon: LucideIcon;
  status: CertificationStatus;
  credentialUrl?: string;
  issuedAt?: string;
};

const certifications: Certification[] = [
  {
    name: "AWS Certified Cloud Practitioner",
    provider: "Amazon Web Services (AWS)",
    category: "Cloud Computing",
    icon: Cloud,
    status: "Planned",
  },
  {
    name: "AWS Certified Solutions Architect – Associate",
    provider: "Amazon Web Services (AWS)",
    category: "Cloud Architecture",
    icon: Blocks,
    status: "Planned",
  },
  {
    name: "Python Certification",
    provider: "Python Institute",
    category: "Programming & Software Development",
    icon: Code2,
    status: "Planned",
  },
  {
    name: "Cisco CCNA",
    provider: "Cisco",
    category: "Networking",
    icon: Network,
    status: "Planned",
  },
  {
    name: "Microsoft Azure Fundamentals (AZ-900)",
    provider: "Microsoft",
    category: "Cloud Computing",
    icon: ShieldCheck,
    status: "Planned",
  },
];

const statusStyles: Record<CertificationStatus, string> = {
  Planned:
    "bg-amber-100 text-amber-800 dark:bg-amber-500/10 dark:text-amber-300",
  "In Progress":
    "bg-blue-100 text-blue-800 dark:bg-blue-500/10 dark:text-blue-300",
  Completed:
    "bg-green-100 text-green-800 dark:bg-green-500/10 dark:text-green-300",
};

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="scroll-mt-24 border-t border-[#E4E7EC] bg-white py-24 dark:border-[#263449] dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="mb-4 font-mono text-sm font-semibold tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
              CONTINUOUS LEARNING
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Certifications &amp; Professional Development
            </h2>
            <p className="mt-5 text-base leading-8 text-[#667085] dark:text-[#94A3B8]">
              Currently investing in skills and industry-recognized
              certifications to strengthen my expertise in software engineering,
              cloud computing, and emerging technologies.
            </p>
          </div>
          <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-[#E4E7EC] bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#475467] dark:border-[#344054] dark:bg-[#111C2E] dark:text-[#CBD5E1]">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            Coming Soon / In Progress
          </span>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certification) => {
            const Icon = certification.icon;

            return (
              <article
                key={certification.name}
                className="flex h-full flex-col rounded-2xl border border-[#E4E7EC] bg-[#F8FAFC] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-lg hover:shadow-slate-900/5 dark:border-[#263449] dark:bg-[#111C2E] dark:hover:border-[#60A5FA]/40"
              >
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] dark:bg-blue-500/10 dark:text-[#60A5FA]">
                    <Icon size={22} aria-hidden="true" />
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold ${statusStyles[certification.status]}`}
                  >
                    {certification.status}
                  </span>
                </div>

                <h3 className="text-lg font-bold leading-7">
                  {certification.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#667085] dark:text-[#94A3B8]">
                  {certification.provider}
                </p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E7EC] pt-5 dark:border-[#263449]">
                  <span className="text-xs font-medium text-[#475467] dark:text-[#CBD5E1]">
                    {certification.category}
                  </span>
                  {certification.status === "Completed" &&
                    certification.credentialUrl && (
                      <a
                        href={certification.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] dark:text-[#60A5FA] dark:hover:text-[#93C5FD]"
                      >
                        Verify credential
                      </a>
                    )}
                  {certification.status === "Completed" &&
                    certification.issuedAt && (
                      <time className="text-xs text-[#667085] dark:text-[#94A3B8]">
                        Issued {certification.issuedAt}
                      </time>
                    )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
