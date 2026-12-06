import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Code2 } from "lucide-react";
import IntroSequence from "@/components/intro/IntroSequence";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <IntroSequence>
      <div className="min-h-screen overflow-x-clip bg-background text-foreground">
        <main>
          <Navbar />
          <section className="relative mx-auto flex min-h-[calc(100dvh-5rem)] max-w-7xl items-center px-6 py-16 lg:px-10">
          <div className="pointer-events-none absolute left-1/2 top-12 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[100px]" />
          <div className="relative w-full">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-5 text-xs font-bold tracking-[0.22em] text-accent">
                MAURICE KABUBU · SOFTWARE DEVELOPER &amp; BUILDER
              </p>
              <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                Building software
                <span className="block text-accent">that solves real problems.</span>
              </h1>
              <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-text-muted sm:text-lg">
                Choose the experience that fits what you are looking for.
              </p>
            </div>

            <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-2">
              <Link
                href="/clients"
                className="group rounded-2xl border border-border bg-surface p-7 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl sm:p-9"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <BriefcaseBusiness size={24} />
                </div>
                <p className="mt-8 text-xs font-bold tracking-[0.18em] text-accent">
                  FOR CLIENTS
                </p>
                <h2 className="mt-3 text-2xl font-bold sm:text-3xl">Discover software solutions</h2>
                <p className="mt-4 leading-7 text-text-muted">
                  Explore products, business applications and digital solutions for your organisation.
                </p>
                <span className="mt-8 inline-flex items-center gap-3 font-semibold text-accent">
                  Explore Solutions
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>

              <Link
                href="/recruiters"
                className="group rounded-2xl border border-border bg-surface p-7 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl sm:p-9"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Code2 size={24} />
                </div>
                <p className="mt-8 text-xs font-bold tracking-[0.18em] text-accent">
                  FOR RECRUITERS
                </p>
                <h2 className="mt-3 text-2xl font-bold sm:text-3xl">Explore the engineering profile</h2>
                <p className="mt-4 leading-7 text-text-muted">
                  Review technical skills, engineering projects, education and professional qualifications.
                </p>
                <span className="mt-8 inline-flex items-center gap-3 font-semibold text-accent">
                  Explore Developer Profile
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </div>
          </div>
          </section>
        </main>
        <Footer />
      </div>
    </IntroSequence>
  );
}
