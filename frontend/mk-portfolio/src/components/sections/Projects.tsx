import Link from "next/link";
import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";
import { getProductBySlug } from "@/data/products";
import { projectCaseStudies } from "@/data/projects";
import ProductScreenshot from "@/components/products/ProductScreenshot";

export default function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-[#E4E7EC] bg-[#F8FAFC] py-24 dark:border-[#263449] dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 font-mono text-sm font-semibold tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
              SELECTED ENGINEERING WORK
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              The thinking behind the build.
            </h2>
            <p className="mt-5 text-base leading-8 text-[#667085] dark:text-[#94A3B8]">
              Each case study focuses on the problem, product decisions and
              engineering work behind an application—not just what it does.
            </p>
          </div>
          <Link
            href="https://github.com/mauricekabubu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] dark:text-[#60A5FA]"
          >
            Explore GitHub
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projectCaseStudies.map((caseStudy, index) => {
            const product = getProductBySlug(caseStudy.productSlug);

            return (
              <article
                key={caseStudy.productSlug}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-xl hover:shadow-slate-900/5 dark:border-[#263449] dark:bg-[#111C2E] dark:hover:border-[#60A5FA]/40"
              >
                <div className="overflow-hidden border-b border-[#E4E7EC] dark:border-[#263449]">
                  <ProductScreenshot
                    image={product.screenshots[0]}
                    productName={product.name}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="mb-2 font-mono text-[10px] font-semibold tracking-widest text-[#2563EB] dark:text-[#60A5FA]">
                        {product.category}
                      </p>
                      <h3 className="text-xl font-bold tracking-tight">
                        {product.name}
                      </h3>
                    </div>
                    <span className="font-mono text-sm text-[#98A2B3]">
                      / {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#344054] dark:text-[#CBD5E1]">
                        The problem
                      </h4>
                      <p className="mt-2 text-sm leading-6 text-[#667085] dark:text-[#94A3B8]">
                        {caseStudy.problem}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#344054] dark:text-[#CBD5E1]">
                        The solution
                      </h4>
                      <p className="mt-2 text-sm leading-6 text-[#667085] dark:text-[#94A3B8]">
                        {caseStudy.solution}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#344054] dark:text-[#CBD5E1]">
                      Engineering highlights
                    </h4>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {caseStudy.engineeringHighlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="rounded-md border border-[#E4E7EC] bg-[#F8FAFC] px-2.5 py-1.5 text-[11px] font-medium text-[#475467] dark:border-[#344054] dark:bg-[#172338] dark:text-[#CBD5E1]"
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {product.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md bg-blue-50 px-2.5 py-1.5 text-[11px] font-medium text-[#2563EB] dark:bg-blue-500/10 dark:text-[#60A5FA]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {(product.demoUrl || caseStudy.sourceUrl) && (
                    <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-[#E4E7EC] pt-5 dark:border-[#263449]">
                      {product.demoUrl && (
                        <a
                          href={product.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] dark:text-[#60A5FA]"
                        >
                          Live demo
                          <ExternalLink size={15} />
                        </a>
                      )}
                      {caseStudy.sourceUrl && (
                        <a
                          href={caseStudy.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#475467] hover:text-[#101828] dark:text-[#CBD5E1] dark:hover:text-white"
                        >
                          <Code2 size={16} />
                          Source code
                        </a>
                      )}
                    </div>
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
