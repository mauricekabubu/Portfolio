
import Link from "next/link";
import {
  ArrowUpRight,
  Code2,
  Globe,
  ShoppingCart,
  Bot,
  Server,
  Workflow,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Custom Software Development",
    description:
      "Purpose-built software designed around your business processes, operational needs and specific challenges.",
    icon: Code2,
    capabilities: [
      "Business management systems",
      "Custom business applications",
      "Workflow solutions",
    ],
  },
  {
    number: "02",
    title: "Web Application Development",
    description:
      "Modern, responsive web applications that help businesses deliver services, manage operations and reach customers online.",
    icon: Globe,
    capabilities: [
      "Business websites",
      "Web platforms",
      "Responsive interfaces",
    ],
  },
  {
    number: "03",
    title: "E-commerce Solutions",
    description:
      "Digital commerce platforms that help businesses showcase products, manage orders and serve customers online.",
    icon: ShoppingCart,
    capabilities: [
      "Online stores",
      "Product management",
      "Order management",
    ],
  },
  {
    number: "04",
    title: "AI Integration & Automation",
    description:
      "Practical AI-powered features and automated workflows that reduce repetitive work and improve digital experiences.",
    icon: Bot,
    capabilities: [
      "AI chatbot integration",
      "Business process automation",
      "Intelligent assistants",
    ],
  },
  {
    number: "05",
    title: "Backend Development & APIs",
    description:
      "Reliable server-side systems and APIs that power applications, handle data and connect digital services.",
    icon: Server,
    capabilities: [
      "Django development",
      "REST API development",
      "Database integration",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-24 border-t border-[#E4E7EC] bg-white py-24 dark:border-[#263449] dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* SECTION INTRO */}
        <div className="mb-14 max-w-2xl">
          <p className="mb-4 font-mono text-sm font-semibold tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
            WHAT I CAN BUILD FOR YOU
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Services & Solutions
          </h2>

          <p className="mt-5 text-base leading-8 text-[#667085] dark:text-[#94A3B8]">
            From business systems to AI-powered applications, I help
            transform business needs and ideas into practical digital
            solutions.
          </p>
        </div>

        {/* SERVICES GRID */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className="group flex flex-col rounded-2xl border border-[#E4E7EC] bg-[#F8FAFC] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-xl hover:shadow-slate-900/5 dark:border-[#263449] dark:bg-[#111C2E] dark:hover:border-[#60A5FA]/40"
              >
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB] dark:bg-blue-500/10 dark:text-[#60A5FA]">
                    <Icon size={23} />
                  </div>

                  <span className="font-mono text-sm text-[#98A2B3]">
                    / {service.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-tight">
                  {service.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-[#667085] dark:text-[#94A3B8]">
                  {service.description}
                </p>

                <div className="mt-7 border-t border-[#E4E7EC] pt-5 dark:border-[#263449]">
                  <p className="mb-4 font-mono text-[10px] font-semibold tracking-widest text-[#98A2B3]">
                    WHAT&apos;S INCLUDED
                  </p>

                  <ul className="space-y-3">
                    {service.capabilities.map((capability) => (
                      <li
                        key={capability}
                        className="flex items-center gap-3 text-sm text-[#475467] dark:text-[#CBD5E1]"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]" />
                        {capability}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/clients#contact?service=${encodeURIComponent(service.title)}`}
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] dark:text-[#60A5FA]"
                >
                  Discuss this service
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </article>
            );
          })}
        </div>

        {/* CUSTOM SOLUTION CTA */}
        <div className="mt-12 overflow-hidden rounded-2xl bg-[#101828] p-8 text-white dark:bg-[#172338] sm:p-10">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-blue-300">
                <Workflow size={16} />
                BEYOND STANDARD SOLUTIONS
              </div>

              <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Need something built specifically for your business?
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-300">
                Every business has different needs. Tell me what you&apos;re
                trying to solve, and we can discuss a solution that fits.
              </p>
            </div>

            <Link
              href="/clients#contact"
              className="inline-flex w-fit shrink-0 items-center gap-3 rounded-lg bg-[#2563EB] px-6 py-4 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-[#1D4ED8]"
            >
              Request a Consultation
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
