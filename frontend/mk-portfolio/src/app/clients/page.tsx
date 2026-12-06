import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Products from "@/components/sections/Products";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Software Products & Development",
  description:
    "Explore practical software products, custom web applications and business automation solutions by Maurice Kabubu.",
};

export default function ClientsPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <main>
        <Navbar />
        <section id="home" className="relative border-b border-border px-6 py-20 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="mb-5 text-xs font-bold tracking-[0.2em] text-accent">
            MAURICE KABUBU · SOFTWARE BUILDER
          </p>
          <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Software built to move
            <span className="block text-accent">businesses forward.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-text-muted sm:text-lg">
            I build practical software solutions, business applications and intelligent
            automation systems that help organisations improve operations and solve real-world problems.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/clients#products"
              className="inline-flex items-center gap-3 rounded-lg bg-accent px-6 py-4 text-sm font-semibold text-white hover:bg-accent-hover"
            >
              Explore Products
              <ArrowUpRight size={17} />
            </Link>
            <Link
              href="/clients#contact"
              className="inline-flex items-center gap-3 rounded-lg border border-border-strong bg-surface px-6 py-4 text-sm font-semibold"
            >
              Discuss a Project
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        </section>
        <Products />
        <Services />
        <div id="case-studies">
          <Projects />
        </div>
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
