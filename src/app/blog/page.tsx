import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/metadata";
import { BreadcrumbSchema } from "@/components/JsonLd";
import { CTA } from "@/components/CTA";
import { SITE_URL } from "@/lib/constants";
import { getAllPosts } from "@/lib/blog";
import { ArrowRight, Clock } from "lucide-react";

export const metadata: Metadata = generatePageMetadata({
  title: "AI Engineering Blog — Insights by Saad Aziz",
  description:
    "Technical articles on AI engineering, multi-agent systems, RAG pipelines, LangChain, LangGraph, and production AI infrastructure by Saad Aziz.",
  path: "/blog",
  keywords: [
    "AI engineering blog",
    "multi-agent systems tutorial",
    "RAG pipeline guide",
    "LangChain tutorial",
    "LangGraph guide",
    "AI engineer blog",
  ],
});

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Blog", url: `${SITE_URL}/blog` },
        ]}
      />

      <section className="mx-auto max-w-5xl px-6 pb-16 pt-20 sm:pt-24">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
          AI Engineering Blog
        </h1>
        <p className="mt-3 max-w-2xl text-neutral-600 dark:text-neutral-400">
          Technical deep-dives on multi-agent systems, RAG architectures,
          LangChain, LangGraph, and building production AI systems.
        </p>

        {posts.length === 0 ? (
          <div className="mt-12 rounded-xl border border-neutral-200 p-12 text-center dark:border-neutral-800">
            <p className="text-lg font-medium text-neutral-900 dark:text-white">
              Blog posts coming soon.
            </p>
            <p className="mt-2 text-sm text-neutral-500">
              I&apos;m working on in-depth technical articles about AI
              engineering. Check back soon or follow me on LinkedIn for updates.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group rounded-xl border border-neutral-200 p-6 transition-colors hover:border-blue-300 dark:border-neutral-800 dark:hover:border-blue-800"
              >
                <div className="flex items-center gap-3 text-xs text-neutral-500">
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {post.readingTime}
                  </span>
                </div>
                <h2 className="mt-3 text-lg font-semibold text-neutral-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {post.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="mt-4 flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                  Read Article <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        )}

        <section className="mt-16">
          <CTA
            title="Want to Discuss AI Engineering?"
            description="I write about what I build. If you have questions or want to collaborate on an article, reach out."
          />
        </section>
      </section>
    </>
  );
}
