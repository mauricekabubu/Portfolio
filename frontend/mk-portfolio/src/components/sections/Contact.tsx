
"use client";

import {
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CodeXml,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { getProductFromQuery, products } from "@/data/products";

type FormData = {
  name: string;
  email: string;
  organization: string;
  subject: string;
  enquiryType: string;
  product: string;
  message: string;
};

const initialForm: FormData = {
  name: "",
  email: "",
  organization: "",
  subject: "",
  enquiryType: "Custom Software Development",
  product: "",
  message: "",
};

function ProductQuerySync({
  onProductQuery,
}: {
  onProductQuery: (value: string | null) => void;
}) {
  const searchParams = useSearchParams();
  const productQuery = searchParams.get("product");

  useEffect(() => {
    onProductQuery(productQuery);
  }, [onProductQuery, productQuery]);

  return null;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const userSelectedEnquiry = useRef(false);
  const autoSubject = useRef("");
  const autoMessage = useRef("");

  const handleProductQuery = useCallback((value: string | null) => {
    const product = getProductFromQuery(value);

    if (!product) {
      setFormData((previous) => ({ ...previous, product: "" }));
      autoSubject.current = "";
      autoMessage.current = "";
      return;
    }

    const nextSubject = `Product enquiry: ${product.name}`;
    const nextMessage = `I'm interested in ${product.name}.`;
    const previousAutoSubject = autoSubject.current;
    const previousAutoMessage = autoMessage.current;
    autoSubject.current = nextSubject;
    autoMessage.current = nextMessage;

    setFormData((previous) => ({
      ...previous,
      product: product.slug,
      enquiryType: userSelectedEnquiry.current
        ? previous.enquiryType
        : "Existing Software Product",
      subject:
        !previous.subject || previous.subject === previousAutoSubject
          ? nextSubject
          : previous.subject,
      message:
        !previous.message || previous.message === previousAutoMessage
          ? nextMessage
          : previous.message,
    }));
  }, []);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;

    if (name === "enquiryType") {
      userSelectedEnquiry.current = true;
    }

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      formData.subject || `${formData.enquiryType} enquiry`,
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nBusiness / organisation: ${formData.organization}\nProject type: ${formData.enquiryType}\n\n${formData.message}`,
    );
    window.location.href = `mailto:mauricekabubu2006@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white px-6 py-24 dark:bg-[#0B1120] lg:px-10"
    >
      <Suspense fallback={null}>
        <ProductQuerySync onProductQuery={handleProductQuery} />
      </Suspense>
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <span className="mb-4 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
            <span className="h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400" />
            Get in touch
          </span>

          <h2 className="text-3xl font-bold tracking-tight text-[#101828] dark:text-white sm:text-4xl lg:text-5xl">
            Have an idea?
            <span className="block text-blue-600 dark:text-blue-400">
              Let&apos;s build it.
            </span>
          </h2>

          <p className="mt-5 text-base leading-8 text-[#667085] dark:text-slate-400 sm:text-lg">
            Whether you need an existing software product, a custom business
            system, or want to discuss a potential collaboration, I&apos;d be glad
            to hear from you.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Contact information */}
          <div>
            <h3 className="text-xl font-semibold text-[#101828] dark:text-white">
              Let&apos;s start a conversation
            </h3>

            <p className="mt-3 max-w-md leading-7 text-[#667085] dark:text-slate-400">
              Tell me what you&apos;re working on, the problem you&apos;re trying to
              solve, or the kind of software you need.
            </p>

            <div className="mt-9 space-y-6">
              <a
                href="mailto:mauricekabubu2006@gmail.com"
                className="group flex items-start gap-4"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-100 dark:bg-blue-500/10 dark:text-blue-400 dark:group-hover:bg-blue-500/20">
                  <Mail size={20} />
                </span>
                <span>
                  <span className="block text-sm text-[#667085] dark:text-slate-400">
                    Email
                  </span>
                  <span className="mt-1 block break-all font-medium text-[#101828] group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                    mauricekabubu2006@gmail.com
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <Phone size={20} />
                </span>
                <span>
                  <span className="block text-sm text-[#667085] dark:text-slate-400">
                    Phone
                  </span>
                  <span className="mt-1 block font-medium text-[#101828] dark:text-white">
                    0716540107
                  </span>
                </span>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <MapPin size={20} />
                </span>
                <span>
                  <span className="block text-sm text-[#667085] dark:text-slate-400">
                    Location
                  </span>
                  <span className="mt-1 block font-medium text-[#101828] dark:text-white">
                    Nairobi, Kenya
                  </span>
                  <span className="mt-1 block text-sm text-[#667085] dark:text-slate-400">
                    Available for remote opportunities
                  </span>
                </span>
              </div>
            </div>

            <div className="mt-10 border-t border-[#E4E7EC] pt-7 dark:border-[#263449]">
              <p className="mb-4 text-sm font-medium text-[#667085] dark:text-slate-400">
                Find me online
              </p>

              <a
                href="https://github.com/mauricekabubu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E4E7EC] px-4 py-2.5 text-sm font-medium text-[#344054] transition-colors hover:border-blue-500 hover:text-blue-600 dark:border-[#263449] dark:text-slate-300 dark:hover:text-blue-400"
              >
                <CodeXml size={18} />
                GitHub
                <ArrowRight size={15} />
              </a>
            </div>
          </div>

          {/* Contact form */}
          <div className="rounded-2xl border border-[#E4E7EC] bg-[#F8FAFC] p-6 dark:border-[#263449] dark:bg-[#111C2E] sm:p-8">
            {submitted ? (
              <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400">
                  <Send size={28} />
                </span>

                <h3 className="mt-6 text-2xl font-bold text-[#101828] dark:text-white">
                  Opening your email app
                </h3>

                <p className="mt-3 max-w-sm leading-7 text-[#667085] dark:text-slate-400">
                  Review and send the prepared message from your email application.
                  This form does not submit to a server.
                </p>

                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-7 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-xl font-semibold text-[#101828] dark:text-white">
                  Send an enquiry
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#667085] dark:text-slate-400">
                  Share a few details and let&apos;s discuss your idea.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-medium text-[#344054] dark:text-slate-300"
                      >
                        Your name
                      </label>
                      <input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                        className="w-full rounded-lg border border-[#D0D5DD] bg-white px-4 py-3 text-sm text-[#101828] outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 dark:border-[#34445C] dark:bg-[#0B1120] dark:text-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-medium text-[#344054] dark:text-slate-300"
                      >
                        Email address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                        className="w-full rounded-lg border border-[#D0D5DD] bg-white px-4 py-3 text-sm text-[#101828] outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 dark:border-[#34445C] dark:bg-[#0B1120] dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="organization"
                      className="mb-2 block text-sm font-medium text-[#344054] dark:text-slate-300"
                    >
                      Business or organization
                    </label>
                    <input
                      id="organization"
                      name="organization"
                      value={formData.organization}
                      onChange={handleChange}
                      placeholder="Company or organization name"
                      className="w-full rounded-lg border border-[#D0D5DD] bg-white px-4 py-3 text-sm text-[#101828] outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 dark:border-[#34445C] dark:bg-[#0B1120] dark:text-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-2 block text-sm font-medium text-[#344054] dark:text-slate-300"
                    >
                      Subject
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What would you like to discuss?"
                      required
                      className="w-full rounded-lg border border-[#D0D5DD] bg-white px-4 py-3 text-sm text-[#101828] outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 dark:border-[#34445C] dark:bg-[#0B1120] dark:text-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiryType"
                      className="mb-2 block text-sm font-medium text-[#344054] dark:text-slate-300"
                    >
                      What are you looking for?
                    </label>
                    <select
                      id="enquiryType"
                      name="enquiryType"
                      value={formData.enquiryType}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-[#D0D5DD] bg-white px-4 py-3 text-sm text-[#101828] outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 dark:border-[#34445C] dark:bg-[#0B1120] dark:text-white"
                    >
                      <option>Custom Software Development</option>
                      <option>Existing Software Product</option>
                      <option>Web Application Development</option>
                      <option>E-commerce Solution</option>
                      <option>AI Integration & Automation</option>
                      <option>Backend Development & APIs</option>
                      <option>Collaboration / Employment</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="product"
                      className="mb-2 block text-sm font-medium text-[#344054] dark:text-slate-300"
                    >
                      Product (optional)
                    </label>
                    <select
                      id="product"
                      name="product"
                      value={formData.product}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-[#D0D5DD] bg-white px-4 py-3 text-sm text-[#101828] outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 dark:border-[#34445C] dark:bg-[#0B1120] dark:text-white"
                    >
                      <option value="">No specific product</option>
                      {products.map((product) => (
                        <option key={product.slug} value={product.slug}>
                          {product.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-medium text-[#344054] dark:text-slate-300"
                    >
                      Tell me about your idea
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe what you need, the problem you're solving, or what you have in mind..."
                      rows={5}
                      required
                      className="w-full resize-y rounded-lg border border-[#D0D5DD] bg-white px-4 py-3 text-sm text-[#101828] outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 dark:border-[#34445C] dark:bg-[#0B1120] dark:text-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-[#111C2E]"
                  >
                    Send enquiry
                    <ArrowRight size={17} />
                  </button>

                  <p className="text-center text-xs leading-5 text-[#667085] dark:text-slate-500">
                    This form prepares a message in your email application.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
