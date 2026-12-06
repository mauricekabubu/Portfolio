
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";

const clientNavigation = [
  { label: "Home", href: "/clients" },
  { label: "Products", href: "/clients#products" },
  { label: "Services", href: "/clients#services" },
  { label: "Case Studies", href: "/clients#case-studies" },
  { label: "About", href: "/clients#about" },
  { label: "Contact", href: "/clients#contact" },
];

const recruiterNavigation = [
  { label: "Overview", href: "/recruiters" },
  { label: "Skills", href: "/recruiters#skills" },
  { label: "Projects", href: "/recruiters#projects" },
  { label: "Education", href: "/recruiters#education" },
  { label: "Certifications", href: "/recruiters#certifications" },
  { label: "CV", href: "/recruiters#cv" },
  { label: "Contact", href: "/recruiters#contact" },
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [atFooterBoundary, setAtFooterBoundary] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const isRecruiter =
    pathname.startsWith("/recruiters") ||
    (!pathname.startsWith("/clients") && pathname === "/recruiters");
  const audience = isRecruiter ? "recruiters" : "clients";
  const navigation = isRecruiter ? recruiterNavigation : clientNavigation;

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    let frame = 0;
    const updateFooterBoundary = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const footer = document.querySelector("footer");
        const header = headerRef.current;

        if (!footer || !header) return;

        const reachedFooter =
          footer.getBoundingClientRect().top < window.innerHeight;
        setAtFooterBoundary(reachedFooter);
        if (reachedFooter) setMenuOpen(false);
      });
    };

    updateFooterBoundary();
    window.addEventListener("scroll", updateFooterBoundary, { passive: true });
    window.addEventListener("resize", updateFooterBoundary);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateFooterBoundary);
      window.removeEventListener("resize", updateFooterBoundary);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      ref={headerRef}
      aria-hidden={atFooterBoundary}
      inert={atFooterBoundary}
      className={`sticky top-0 z-50 border-b border-[#E4E7EC]/80 bg-white/95 backdrop-blur-md transition-transform duration-200 dark:border-[#263449] dark:bg-[#0B1120]/95 motion-reduce:transition-none ${
        atFooterBoundary ? "-translate-y-full" : ""
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10"
      >
        <Link
          href="/"
          onClick={closeMenu}
          className="group flex items-center gap-3"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white transition-transform group-hover:scale-105">
            MK.
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-[#101828] dark:text-white md:block">
            MAURICE KABUBU
          </span>
        </Link>

        <div className="hidden items-center rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] p-1 dark:border-[#263449] dark:bg-[#111C2E] xl:flex">
          <Link
            href="/clients"
            aria-current={audience === "clients" ? "page" : undefined}
            className={`rounded-md px-3 py-2 text-[11px] font-bold tracking-wider transition-colors ${audience === "clients" ? "bg-blue-600 text-white" : "text-[#667085] hover:text-blue-600 dark:text-slate-400"}`}
          >
            CLIENTS
          </Link>
          <Link
            href="/recruiters"
            aria-current={audience === "recruiters" ? "page" : undefined}
            className={`rounded-md px-3 py-2 text-[11px] font-bold tracking-wider transition-colors ${audience === "recruiters" ? "bg-blue-600 text-white" : "text-[#667085] hover:text-blue-600 dark:text-slate-400"}`}
          >
            RECRUITERS
          </Link>
        </div>

        <div className="hidden items-center gap-3 xl:flex">
          {navigation.slice(1, 5).map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-xs font-medium text-[#667085] transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
            >
              {item.label}
            </Link>
          ))}
          <button
              type="button"
              onClick={() =>
                setTheme(theme === "dark" ? "light" : "dark")
              }
              aria-label="Toggle colour theme"
              className="rounded-lg p-2 text-[#667085] transition-colors hover:bg-[#F2F4F7] dark:text-slate-400 dark:hover:bg-[#1B2A40]"
            >
              {theme === "dark" ? (
                <Sun size={19} />
              ) : (
                <Moon size={19} />
              )}
          </button>

        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <button
              type="button"
              onClick={() =>
                setTheme(theme === "dark" ? "light" : "dark")
              }
              aria-label="Toggle colour theme"
              className="rounded-lg p-2 text-[#667085] hover:bg-[#F2F4F7] dark:text-slate-300 dark:hover:bg-[#1B2A40]"
            >
              {theme === "dark" ? (
                <Sun size={19} />
              ) : (
                <Moon size={19} />
              )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="rounded-lg p-2 text-[#101828] hover:bg-[#F2F4F7] dark:text-white dark:hover:bg-[#1B2A40]"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="absolute left-0 right-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-[#E4E7EC] bg-white px-6 py-5 shadow-lg dark:border-[#263449] dark:bg-[#0B1120] xl:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            <div className="mb-3 grid grid-cols-2 rounded-lg border border-[#E4E7EC] p-1 dark:border-[#263449]">
              <Link
                href="/clients"
                onClick={closeMenu}
                aria-current={audience === "clients" ? "page" : undefined}
                className={`rounded-md px-3 py-3 text-center text-xs font-bold tracking-wider ${audience === "clients" ? "bg-blue-600 text-white" : "text-[#667085] dark:text-slate-400"}`}
              >
                CLIENTS
              </Link>
              <Link
                href="/recruiters"
                onClick={closeMenu}
                aria-current={audience === "recruiters" ? "page" : undefined}
                className={`rounded-md px-3 py-3 text-center text-xs font-bold tracking-wider ${audience === "recruiters" ? "bg-blue-600 text-white" : "text-[#667085] dark:text-slate-400"}`}
              >
                RECRUITERS
              </Link>
            </div>
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                className="rounded-lg px-4 py-3 text-sm font-medium text-[#344054] transition-colors hover:bg-[#F2F4F7] dark:text-slate-300 dark:hover:bg-[#1B2A40]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
