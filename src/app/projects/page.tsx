import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/metadata";
import { BreadcrumbSchema } from "@/components/JsonLd";
import { CTA } from "@/components/CTA";
import { SITE_URL } from "@/lib/constants";
import { projects } from "@/lib/projects";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = generatePageMetadata({
  title: "AI Projects & Case Studies — Saad Aziz",
  description:
    "Explore production AI projects by Saad Aziz: multi-agent systems, RAG pipelines, voice AI, HIPAA-compliant healthcare AI, and enterprise automation. Real systems, real results.",
  path: "/projects",
  keywords: [
    "AI projects",
    "AI portfolio",
    "multi-agent systems projects",
    "RAG pipeline examples",
    "production AI case studies",
  ],
});

const categories = Array.from(new Set(projects.map((p) => p.category)));

export default function ProjectsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Projects", url: `${SITE_URL}/projects` },
        ]}
      />

      <section className="mx-auto max-w-5xl px-6 pb-16 pt-20 sm:pt-24">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
          AI Projects & Case Studies
        </h1>
        <p className="mt-3 max-w-2xl text-neutral-600 dark:text-neutral-400">
          Production AI systems I&apos;ve designed, built, and deployed for
          enterprise clients across healthcare, finance, real estate, and
          marketing.
        </p>

        {categories.map((category) => (
          <section key={category} className="mt-12">
            <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
              {category}
            </h2>
            <div className="mt-4 grid gap-6 sm:grid-cols-2">
              {projects
                .filter((p) => p.category === category)
                .map((project) => (
                  <Link
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    className="group rounded-xl border border-neutral-200 p-6 transition-colors hover:border-blue-300 dark:border-neutral-800 dark:hover:border-blue-800"
                  >
                    <span className="text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      {project.company} · {project.year}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-neutral-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {project.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.slice(0, 5).map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="mt-4 flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                      Read Case Study <ArrowRight size={14} />
                    </span>
                  </Link>
                ))}
            </div>
          </section>
        ))}

        <section className="mt-16">
          <CTA />
        </section>
      </section>
    </>
  );
}
