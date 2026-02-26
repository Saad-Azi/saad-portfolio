import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/metadata";
import { BreadcrumbSchema, ArticleSchema } from "@/components/JsonLd";
import { CTA } from "@/components/CTA";
import { SITE_URL } from "@/lib/constants";
import { projects, getProjectBySlug } from "@/lib/projects";
import { ArrowLeft, CheckCircle } from "lucide-react";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return generatePageMetadata({
    title: `${project.title} — AI Project by Saad Aziz`,
    description: project.headline,
    path: `/projects/${project.slug}`,
    keywords: project.keywords,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Projects", url: `${SITE_URL}/projects` },
          { name: project.title, url: `${SITE_URL}/projects/${project.slug}` },
        ]}
      />
      <ArticleSchema
        title={project.title}
        description={project.headline}
        url={`${SITE_URL}/projects/${project.slug}`}
        datePublished={`${project.year}-01-01`}
      />

      <article className="mx-auto max-w-3xl px-6 pb-16 pt-20 sm:pt-24">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
        >
          <ArrowLeft size={14} /> All Projects
        </Link>

        <header className="mt-6">
          <span className="text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
            {project.category} · {project.company} · {project.year}
          </span>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-3 text-lg text-neutral-600 dark:text-neutral-400">
            {project.headline}
          </p>
        </header>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
            Overview
          </h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
            {project.longDescription.split("\n\n").map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
            Key Results
          </h2>
          <ul className="mt-4 space-y-3">
            {project.highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-3 text-sm text-neutral-700 dark:text-neutral-300"
              >
                <CheckCircle
                  size={18}
                  className="mt-0.5 shrink-0 text-green-500"
                />
                {h}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
            Technology Stack
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-sm text-neutral-700 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <CTA
            title="Need a Similar AI System?"
            description="I build production-grade AI solutions tailored to your business needs. Let's discuss your project."
          />
        </section>
      </article>
    </>
  );
}
