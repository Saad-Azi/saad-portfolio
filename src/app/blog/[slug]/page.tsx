import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/metadata";
import { BreadcrumbSchema, ArticleSchema } from "@/components/JsonLd";
import { CTA } from "@/components/CTA";
import { SITE_URL } from "@/lib/constants";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";

export function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return generatePageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.updated || post.date,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Blog", url: `${SITE_URL}/blog` },
          { name: post.title, url: `${SITE_URL}/blog/${post.slug}` },
        ]}
      />
      <ArticleSchema
        title={post.title}
        description={post.description}
        url={`${SITE_URL}/blog/${post.slug}`}
        image={post.image}
        datePublished={post.date}
        dateModified={post.updated || post.date}
      />

      <article className="mx-auto max-w-3xl px-6 pb-16 pt-20 sm:pt-24">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-sm text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
        >
          <ArrowLeft size={14} /> All Articles
        </Link>

        <header className="mt-6">
          <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
            {post.title}
          </h1>
          <p className="mt-3 text-lg text-neutral-600 dark:text-neutral-400">
            {post.description}
          </p>
          <div className="mt-4 flex items-center gap-4 text-sm text-neutral-500">
            <span className="flex items-center gap-1">
              <Calendar size={14} />
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} />
              {post.readingTime}
            </span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        <div className="prose mt-10 max-w-none text-neutral-700 dark:text-neutral-300">
          <MDXRemote source={post.content} />
        </div>

        <footer className="mt-12 border-t border-neutral-200 pt-8 dark:border-neutral-800">
          <div className="rounded-xl bg-neutral-50 p-6 dark:bg-neutral-900">
            <p className="text-sm font-semibold text-neutral-900 dark:text-white">
              Written by Saad Aziz
            </p>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              AI Engineer building production-grade multi-agent systems, RAG
              pipelines, and GenAI infrastructure.
            </p>
            <div className="mt-3 flex gap-3">
              <Link
                href="/about"
                className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400"
              >
                About Me
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </footer>

        <section className="mt-12">
          <CTA />
        </section>
      </article>
    </>
  );
}
