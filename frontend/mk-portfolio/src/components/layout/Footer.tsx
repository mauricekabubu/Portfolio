
import Link from "next/link";
import {
  ArrowUpRight,
  GitBranch,
  Mail,
  MapPin,
} from "lucide-react";

const footerLinks = [
  { label: "Client Experience", href: "/clients" },
  { label: "Products", href: "/clients#products" },
  { label: "Services", href: "/clients#services" },
  { label: "Recruiter Profile", href: "/recruiters" },
  { label: "Projects", href: "/recruiters#projects" },
  { label: "Contact", href: "/clients#contact" },
];

const services = [
  "Custom Software Development",
  "Web Applications",
  "E-commerce Solutions",
  "AI Integration & Automation",
  "Backend Development",
];

export default function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-[#E4E7EC] bg-[#F8FAFC] px-6 pb-8 pt-16 dark:border-[#263449] dark:bg-[#080F1D] lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr] lg:gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 font-bold text-white">
                MK.
              </span>
              <span className="font-semibold tracking-tight text-[#101828] dark:text-white">
                MAURICE KABUBU
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-[#667085] dark:text-slate-400">
              Building software that solves real problems. Practical
              products, business systems and AI-powered solutions.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://github.com/mauricekabubu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4E7EC] text-[#667085] transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-[#263449] dark:text-slate-400 dark:hover:text-blue-400"
              >
                <GitBranch size={18} />
              </a>

              <a
                href="mailto:mauricekabubu2006@gmail.com"
                aria-label="Send email"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E4E7EC] text-[#667085] transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-[#263449] dark:text-slate-400 dark:hover:text-blue-400"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-[#101828] dark:text-white">
              Navigation
            </h3>

            <ul className="mt-5 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#667085] transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-[#101828] dark:text-white">
              What I Build
            </h3>

            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="/clients#services"
                    className="text-sm leading-6 text-[#667085] transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-[#101828] dark:text-white">
              Get in touch
            </h3>

            <div className="mt-5 space-y-4">
              <a
                href="mailto:mauricekabubu2006@gmail.com"
                className="flex items-start gap-3 text-sm text-[#667085] transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
              >
                <Mail size={17} className="mt-0.5 shrink-0" />
                <span className="break-all">
                  mauricekabubu2006@gmail.com
                </span>
              </a>

              <div className="flex items-start gap-3 text-sm text-[#667085] dark:text-slate-400">
                <MapPin size={17} className="mt-0.5 shrink-0" />
                Nairobi, Kenya
              </div>
            </div>

            <Link
              href="/clients#contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400"
            >
              Start a conversation
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[#E4E7EC] pt-7 dark:border-[#263449] sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#667085] dark:text-slate-500">
            © {year} Maurice Kabubu. All rights reserved.
          </p>

          <Link
            href="/"
            className="text-sm font-medium text-[#667085] transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
          >
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}
