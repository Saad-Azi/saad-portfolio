import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import { BreadcrumbSchema } from "@/components/JsonLd";
import { SITE_URL, PERSON } from "@/lib/constants";
import { Mail, Linkedin, Github, MapPin } from "lucide-react";

export const metadata: Metadata = generatePageMetadata({
  title: "Contact Saad Aziz — Hire an AI Engineer",
  description:
    "Get in touch with Saad Aziz, AI Engineer. Available for consulting, contract work, and full-time AI engineering opportunities. Multi-agent systems, RAG pipelines, and GenAI infrastructure.",
  path: "/contact",
  keywords: [
    "contact AI engineer",
    "hire AI engineer",
    "AI consulting contact",
    "Saad Aziz contact",
  ],
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Contact", url: `${SITE_URL}/contact` },
        ]}
      />

      <section className="mx-auto max-w-3xl px-6 pb-16 pt-20 sm:pt-24">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
          Get in Touch
        </h1>
        <p className="mt-3 text-lg text-neutral-600 dark:text-neutral-400">
          I&apos;m available for AI engineering consulting, contract work, and
          full-time opportunities. Tell me about your project and I&apos;ll get
          back to you within 24 hours.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          <div className="space-y-6">
            <a
              href={`mailto:${PERSON.email}`}
              className="flex items-start gap-4 rounded-xl border border-neutral-200 p-5 transition-colors hover:border-blue-300 dark:border-neutral-800 dark:hover:border-blue-800"
            >
              <Mail
                size={20}
                className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
              />
              <div>
                <h2 className="text-sm font-semibold text-neutral-900 dark:text-white">
                  Email
                </h2>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                  {PERSON.email}
                </p>
              </div>
            </a>

            <a
              href={PERSON.sameAs[0]}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 rounded-xl border border-neutral-200 p-5 transition-colors hover:border-blue-300 dark:border-neutral-800 dark:hover:border-blue-800"
            >
              <Linkedin
                size={20}
                className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
              />
              <div>
                <h2 className="text-sm font-semibold text-neutral-900 dark:text-white">
                  LinkedIn
                </h2>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                  linkedin.com/in/saadaziz-ai
                </p>
              </div>
            </a>

            <a
              href={PERSON.sameAs[1]}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 rounded-xl border border-neutral-200 p-5 transition-colors hover:border-blue-300 dark:border-neutral-800 dark:hover:border-blue-800"
            >
              <Github
                size={20}
                className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
              />
              <div>
                <h2 className="text-sm font-semibold text-neutral-900 dark:text-white">
                  GitHub
                </h2>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                 https://github.com/Saad-Azi
                </p>
              </div>
            </a>

            <div className="flex items-start gap-4 rounded-xl border border-neutral-200 p-5 dark:border-neutral-800">
              <MapPin
                size={20}
                className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
              />
              <div>
                <h2 className="text-sm font-semibold text-neutral-900 dark:text-white">
                  Location
                </h2>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                  Lahore, Pakistan · Available Worldwide (Remote)
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900">
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
              What I Can Help With
            </h2>
            <ul className="mt-4 space-y-3">
              {[
                "Multi-agent system design and development",
                "RAG pipeline architecture and deployment",
                "Voice AI and real-time processing systems",
                "AI automation and workflow integration",
                "GenAI infrastructure and DevOps",
                "LLM integration and prompt engineering",
                "HIPAA-compliant AI systems",
                "AI strategy and technical consulting",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-neutral-600 dark:text-neutral-400"
                >
                  <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 rounded-xl bg-blue-600 p-8 text-center dark:bg-blue-700">
          <h2 className="text-xl font-bold text-white">
            Prefer Email?
          </h2>
          <p className="mt-2 text-sm text-blue-100">
            Send me a message at{" "}
            <a
              href={`mailto:${PERSON.email}`}
              className="font-medium text-white underline underline-offset-2"
            >
              {PERSON.email}
            </a>{" "}
            and I&apos;ll respond within 24 hours.
          </p>
        </div>
      </section>
    </>
  );
}
