"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
  X,
} from "lucide-react";
import { products } from "@/data/products";
import type { Product } from "@/data/products";
import ProductScreenshot from "@/components/products/ProductScreenshot";

function ProductDetails({
  product,
  screenshotIndex,
  setScreenshotIndex,
  onClose,
  onShowFullSize,
  shouldReduceMotion,
}: {
  product: Product;
  screenshotIndex: number;
  setScreenshotIndex: (index: number | ((currentIndex: number) => number)) => void;
  onClose: () => void;
  onShowFullSize: () => void;
  shouldReduceMotion: boolean;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const screenshot = product.screenshots[screenshotIndex];
  const hasMultipleScreenshots = product.screenshots.length > 1;

  const showPrevious = () => {
    setScreenshotIndex((index) =>
      index === 0 ? product.screenshots.length - 1 : index - 1,
    );
  };

  const showNext = () => {
    setScreenshotIndex((index) => (index + 1) % product.screenshots.length);
  };

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-details-title"
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const focusable = event.currentTarget.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href]',
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (!first || !last) return;

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }}
      className="fixed inset-0 z-[70] flex items-center justify-center overscroll-contain bg-[#101828]/70 p-3 backdrop-blur-sm sm:p-6"
    >
      <div className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-6xl touch-pan-y overflow-x-hidden overflow-y-auto overscroll-contain rounded-2xl border border-[#E4E7EC] bg-white shadow-2xl dark:border-[#263449] dark:bg-[#111C2E] sm:max-h-[calc(100dvh-3rem)]">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[#E4E7EC] bg-white/95 px-4 py-3 backdrop-blur dark:border-[#263449] dark:bg-[#111C2E]/95 sm:px-7 sm:py-4">
          <div className="min-w-0">
            <p className="font-mono text-[10px] font-semibold tracking-widest text-[#2563EB] dark:text-[#60A5FA]">
              {product.category}
            </p>
            <h2
              id="product-details-title"
              className="mt-1 break-words text-base font-bold tracking-tight sm:text-lg"
            >
              {product.name}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={`Close ${product.name} details`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E4E7EC] text-[#475467] transition-colors hover:bg-[#F8FAFC] dark:border-[#344054] dark:text-[#CBD5E1] dark:hover:bg-[#172338]"
          >
            <X size={19} />
          </button>
        </div>

        <div className="grid min-w-0 gap-6 p-4 sm:gap-7 sm:p-7 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <div className="min-w-0">
            <div className="relative overflow-hidden rounded-xl border border-[#E4E7EC] dark:border-[#263449]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={screenshot.src}
                  initial={shouldReduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.16 }}
                >
                  <ProductScreenshot
                    image={screenshot}
                    productName={product.name}
                    onImageClick={onShowFullSize}
                    sizes="(max-width: 1024px) 100vw, 65vw"
                  />
                </motion.div>
              </AnimatePresence>

              {hasMultipleScreenshots && (
                <>
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Show previous screenshot"
                    className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#E4E7EC] bg-white/95 text-[#344054] shadow-sm transition-colors hover:bg-white dark:border-[#344054] dark:bg-[#111C2E]/95 dark:text-[#CBD5E1] sm:left-3"
                  >
                    <ArrowLeft size={17} />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Show next screenshot"
                    className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#E4E7EC] bg-white/95 text-[#344054] shadow-sm transition-colors hover:bg-white dark:border-[#344054] dark:bg-[#111C2E]/95 dark:text-[#CBD5E1] sm:right-3"
                  >
                    <ArrowRight size={17} />
                  </button>
                </>
              )}
            </div>

            {hasMultipleScreenshots && (
              <div
                className="mt-3 flex gap-3 overflow-x-auto pb-2"
                aria-label="Product screenshots"
              >
                {product.screenshots.map((item, index) => (
                  <button
                    type="button"
                    key={item.src}
                    onClick={() => setScreenshotIndex(index)}
                    aria-label={`Show ${item.label} screenshot`}
                    aria-pressed={index === screenshotIndex}
                    className={`w-32 shrink-0 overflow-hidden rounded-lg border text-left transition-colors ${
                      index === screenshotIndex
                        ? "border-[#2563EB] ring-2 ring-[#2563EB]/15 dark:border-[#60A5FA] dark:ring-[#60A5FA]/15"
                        : "border-[#E4E7EC] hover:border-[#98A2B3] dark:border-[#344054] dark:hover:border-[#64748B]"
                    }`}
                  >
                    <ProductScreenshot
                      image={item}
                      productName={product.name}
                      sizes="128px"
                    />
                    <span className="block truncate bg-white px-2 py-1.5 text-[10px] font-medium text-[#475467] dark:bg-[#111C2E] dark:text-[#CBD5E1]">
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex min-w-0 flex-col">
            <div>
              <p className="font-mono text-[10px] font-semibold tracking-widest text-[#2563EB] dark:text-[#60A5FA]">
                PRODUCT OVERVIEW
              </p>
              <p className="mt-3 text-sm leading-7 text-[#667085] dark:text-[#94A3B8]">
                {product.overview}
              </p>
            </div>

            <div className="mt-7">
              <h3 className="text-sm font-bold">Key features</h3>
              <ul className="mt-3 space-y-3">
                {product.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-6 text-[#475467] dark:text-[#CBD5E1]"
                  >
                    <Check
                      size={16}
                      className="mt-1 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7">
              <h3 className="text-sm font-bold">Technologies</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md border border-[#E4E7EC] bg-[#F8FAFC] px-2.5 py-1.5 text-[11px] font-medium text-[#475467] dark:border-[#344054] dark:bg-[#172338] dark:text-[#CBD5E1]"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-auto flex flex-col gap-3 border-t border-[#E4E7EC] pt-6 dark:border-[#263449] sm:mt-8 sm:flex-row">
              {product.demoUrl && (
                <a
                  href={product.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-[#2563EB]"
                >
                  Live demo
                  <ExternalLink size={15} />
                </a>
              )}
              <Link
                href={`/clients?product=${encodeURIComponent(product.name)}#contact`}
                onClick={onClose}
                className="inline-flex min-h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-lg border border-[#D0D5DD] px-4 py-3 text-sm font-semibold text-[#344054] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#344054] dark:text-[#CBD5E1] dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA]"
              >
                Request a Quote
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Products() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [screenshotIndex, setScreenshotIndex] = useState(0);
  const [fullSizeOpen, setFullSizeOpen] = useState(false);
  const detailsTriggerRef = useRef<HTMLButtonElement>(null);
  const fullSizeRef = useRef(false);
  const touchStartRef = useRef<number | null>(null);

  useEffect(() => {
    fullSizeRef.current = fullSizeOpen;
  }, [fullSizeOpen]);

  const closeDetails = () => {
    setFullSizeOpen(false);
    setActiveProduct(null);
  };

  useEffect(() => {
    if (!activeProduct) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (fullSizeRef.current) {
          setFullSizeOpen(false);
        } else {
          setFullSizeOpen(false);
          setActiveProduct(null);
        }
      } else if (event.key === "ArrowLeft") {
        const previousButton = document.querySelector<HTMLButtonElement>(
          '[aria-label="Show previous screenshot"]',
        );
        previousButton?.click();
      } else if (event.key === "ArrowRight") {
        const nextButton = document.querySelector<HTMLButtonElement>(
          '[aria-label="Show next screenshot"]',
        );
        nextButton?.click();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      detailsTriggerRef.current?.focus();
    };
  }, [activeProduct]);

  const requestDetails = (
    product: Product,
    triggerButton: HTMLButtonElement,
  ) => {
    detailsTriggerRef.current = triggerButton;
    setScreenshotIndex(0);
    setFullSizeOpen(false);
    setActiveProduct(product);
  };

  const activeScreenshot = activeProduct?.screenshots[screenshotIndex];

  return (
    <section
      id="products"
      className="scroll-mt-24 border-t border-[#E4E7EC] bg-[#F8FAFC] py-24 dark:border-[#263449] dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 font-mono text-sm font-semibold tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
              SOFTWARE PRODUCTS
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Software built to solve real problems.
            </h2>
            <p className="mt-5 text-base leading-8 text-[#667085] dark:text-[#94A3B8]">
              Explore practical products for business, food, commerce,
              publishing and messaging. Choose a product to see what it does
              and how to enquire.
            </p>
          </div>
          <Link
            href="/clients#contact"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] dark:text-[#60A5FA]"
          >
            Discuss a custom solution
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <motion.article
              key={product.slug}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.3,
                delay: shouldReduceMotion ? 0 : (index % 3) * 0.05,
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4E7EC] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-xl hover:shadow-slate-900/5 dark:border-[#263449] dark:bg-[#111C2E] dark:hover:border-[#60A5FA]/40"
            >
              <div className="overflow-hidden border-b border-[#E4E7EC] dark:border-[#263449]">
                <ProductScreenshot
                  image={product.screenshots[0]}
                  productName={product.name}
                  onImageClick={(event) =>
                    requestDetails(product, event.currentTarget)
                  }
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="mb-2 font-mono text-[10px] font-semibold tracking-widest text-[#2563EB] dark:text-[#60A5FA]">
                      {product.category}
                    </p>
                    <h3 className="text-xl font-bold tracking-tight">
                      {product.name}
                    </h3>
                  </div>
                  <span className="shrink-0 font-mono text-sm text-[#98A2B3]">
                    / {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <p className="mt-3 flex-1 text-sm leading-7 text-[#667085] dark:text-[#94A3B8]">
                  {product.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {product.features.slice(0, 2).map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs leading-5 text-[#475467] dark:text-[#CBD5E1]"
                    >
                      <Check
                        size={14}
                        className="mt-0.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {product.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-[#E4E7EC] bg-[#F8FAFC] px-2.5 py-1.5 text-[11px] font-medium text-[#475467] dark:border-[#344054] dark:bg-[#172338] dark:text-[#CBD5E1]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E4E7EC] pt-5 dark:border-[#263449]">
                  {product.demoUrl && (
                    <a
                      href={product.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-3 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      Live demo
                      <ExternalLink size={14} />
                    </a>
                  )}
                  <Link
                    href={`/clients?product=${encodeURIComponent(product.name)}#contact`}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#D0D5DD] px-3 py-3 text-xs font-semibold text-[#344054] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#344054] dark:text-[#CBD5E1] dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA]"
                  >
                    Request a Quote
                  </Link>
                  <button
                    type="button"
                    onClick={(event) =>
                      requestDetails(product, event.currentTarget)
                    }
                    className="inline-flex w-full items-center justify-center gap-2 py-1 text-xs font-semibold text-[#667085] transition-colors hover:text-[#2563EB] dark:text-[#94A3B8] dark:hover:text-[#60A5FA]"
                  >
                    <Code2 size={14} />
                    View details
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-[#DCE6F8] bg-blue-50/70 p-8 dark:border-[#263449] dark:bg-[#111C2E] sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h3 className="text-xl font-bold sm:text-2xl">
                Have a different idea in mind?
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#667085] dark:text-[#94A3B8]">
                I also develop custom software solutions tailored to specific
                business needs. Let&apos;s turn your idea into something
                practical.
              </p>
            </div>
            <Link
              href="/clients#contact"
              className="inline-flex w-fit shrink-0 items-center gap-3 rounded-lg bg-[#2563EB] px-6 py-4 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-[#1D4ED8]"
            >
              Start a Conversation
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activeProduct && (
          <ProductDetails
            key={activeProduct.slug}
            product={activeProduct}
            screenshotIndex={screenshotIndex}
            setScreenshotIndex={setScreenshotIndex}
            onClose={closeDetails}
            onShowFullSize={() => setFullSizeOpen(true)}
            shouldReduceMotion={shouldReduceMotion}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {fullSizeOpen && activeProduct && activeScreenshot && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProduct.name} screenshot viewer`}
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                setFullSizeOpen(false);
              }
            }}
            onTouchStart={(event) => {
              touchStartRef.current = event.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              const start = touchStartRef.current;
              const end = event.changedTouches[0]?.clientX;
              touchStartRef.current = null;
              if (start === null || end === undefined) return;
              if (start - end > 40) {
                setFullSizeOpen(false);
                document
                  .querySelector<HTMLButtonElement>(
                    '[aria-label="Show next screenshot"]',
                  )
                  ?.click();
                setFullSizeOpen(true);
              } else if (end - start > 40) {
                setFullSizeOpen(false);
                document
                  .querySelector<HTMLButtonElement>(
                    '[aria-label="Show previous screenshot"]',
                  )
                  ?.click();
                setFullSizeOpen(true);
              }
            }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#101828]/95 p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setFullSizeOpen(false)}
              aria-label="Close full-size screenshot"
              className="absolute right-4 top-4 rounded-full border border-white/20 bg-white/10 p-3 text-white hover:bg-white/20"
            >
              <X size={21} />
            </button>
            <ProductScreenshot
              image={activeScreenshot}
              productName={activeProduct.name}
              sizes="100vw"
              className="w-full max-w-6xl rounded-lg"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
