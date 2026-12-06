"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Code2, ExternalLink, X } from "lucide-react";
import { projectCaseStudies } from "@/data/projects";
import { getProductBySlug } from "@/data/products";

export default function RecruiterProjects() {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedSlug) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedSlug(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedSlug]);

  const selected = selectedSlug
    ? projectCaseStudies.find((item) => item.productSlug === selectedSlug)
    : null;
  const selectedProduct = selected
    ? getProductBySlug(selected.productSlug)
    : null;

  return (
    <section id="projects" className="scroll-mt-24 border-y border-border px-6 py-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="mb-4 font-mono text-sm font-bold tracking-wider text-accent">FEATURED PROJECTS</p>
        <h2 className="max-w-3xl text-3xl font-extrabold sm:text-4xl">Built applications, real workflows.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projectCaseStudies.map((caseStudy, index) => {
            const product = getProductBySlug(caseStudy.productSlug);
            return (
              <article key={caseStudy.productSlug} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all hover:-translate-y-1 hover:border-accent/50">
                <div className="relative aspect-[16/9] overflow-hidden border-b border-border bg-surface-secondary">
                  {product.screenshots[0] && (
                    <Image
                      src={product.screenshots[0].src}
                      alt={product.screenshots[0].alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[10px] font-bold tracking-widest text-accent">{product.category}</p>
                      <h3 className="mt-2 text-xl font-bold">{product.name}</h3>
                    </div>
                    <span className="font-mono text-sm text-text-muted">/ {String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-text-muted">{product.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {product.technologies.map((technology) => (
                      <span key={technology} className="rounded-md bg-accent-soft px-2.5 py-1.5 text-[11px] font-semibold text-accent">{technology}</span>
                    ))}
                  </div>
                  <div className="mt-auto flex flex-wrap items-center gap-4 pt-6">
                    <button type="button" onClick={() => setSelectedSlug(caseStudy.productSlug)} className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white">
                      View details <ArrowUpRight size={15} />
                    </button>
                    {caseStudy.sourceUrl && (
                      <a href={caseStudy.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-text-secondary hover:text-accent">
                        <Code2 size={16} /> GitHub
                      </a>
                    )}
                    {product.demoUrl && (
                      <a href={product.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-text-secondary hover:text-accent">
                        Live demo <ExternalLink size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {selected && selectedProduct && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-slate-950/70 p-0 backdrop-blur-sm sm:items-center sm:p-6" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedSlug(null);
        }}>
          <div role="dialog" aria-modal="true" aria-labelledby="project-modal-title" className="max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-2xl border border-border bg-surface shadow-2xl sm:rounded-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-surface/95 px-5 py-4 backdrop-blur sm:px-7">
              <div>
                <p className="text-xs font-bold tracking-wider text-accent">{selectedProduct.category}</p>
                <h3 id="project-modal-title" className="mt-1 text-xl font-bold">{selectedProduct.name}</h3>
              </div>
              <button type="button" aria-label="Close project details" onClick={() => setSelectedSlug(null)} className="flex h-10 w-10 items-center justify-center rounded-lg text-text-muted hover:bg-surface-secondary">
                <X size={20} />
              </button>
            </div>
            <div className="p-5 sm:p-7">
              <div className="relative aspect-[16/8] overflow-hidden rounded-xl border border-border bg-surface-secondary">
                {selectedProduct.screenshots[0] && <Image src={selectedProduct.screenshots[0].src} alt={selectedProduct.screenshots[0].alt} fill sizes="(max-width: 1024px) 100vw, 900px" className="object-cover" />}
              </div>
              <div className="mt-7 grid gap-7 md:grid-cols-2">
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider">Overview</h4>
                  <p className="mt-3 text-sm leading-7 text-text-muted">{selectedProduct.overview}</p>
                  <h4 className="mt-7 text-sm font-bold uppercase tracking-wider">Problem</h4>
                  <p className="mt-3 text-sm leading-7 text-text-muted">{selected.problem}</p>
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider">Solution</h4>
                  <p className="mt-3 text-sm leading-7 text-text-muted">{selected.solution}</p>
                  <h4 className="mt-7 text-sm font-bold uppercase tracking-wider">Core features</h4>
                  <ul className="mt-3 space-y-2 text-sm text-text-muted">
                    {selectedProduct.features.map((feature) => <li key={feature}>• {feature}</li>)}
                  </ul>
                </div>
              </div>
              <div className="mt-7 border-t border-border pt-7">
                <h4 className="text-sm font-bold uppercase tracking-wider">Engineering highlights</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selected.engineeringHighlights.map((highlight) => <span key={highlight} className="rounded-md border border-border px-3 py-2 text-xs text-text-secondary">{highlight}</span>)}
                </div>
                <h4 className="mt-6 text-sm font-bold uppercase tracking-wider">Technology stack</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedProduct.technologies.map((technology) => <span key={technology} className="rounded-md bg-accent-soft px-3 py-2 text-xs font-semibold text-accent">{technology}</span>)}
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6">
                {selected.sourceUrl && <a href={selected.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-border-strong px-4 py-3 text-sm font-semibold"><Code2 size={16} /> GitHub repository</a>}
                {selectedProduct.demoUrl && <a href={selectedProduct.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-white">Live demo <ExternalLink size={16} /></a>}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
