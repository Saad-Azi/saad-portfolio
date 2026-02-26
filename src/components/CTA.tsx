import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CTAProps {
  title?: string;
  description?: string;
  buttonText?: string;
  href?: string;
}

export function CTA({
  title = "Ready to Build Production-Grade AI Systems?",
  description = "I help companies design, build, and deploy multi-agent systems, RAG pipelines, and AI infrastructure that deliver real business impact.",
  buttonText = "Let's Talk",
  href = "/contact",
}: CTAProps) {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-gradient-to-br from-blue-50 to-neutral-50 p-8 dark:border-neutral-800 dark:from-blue-950/20 dark:to-neutral-900 sm:p-12">
      <h2 className="text-2xl font-bold text-neutral-900 dark:text-white sm:text-3xl">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-neutral-600 dark:text-neutral-400">
        {description}
      </p>
      <Link
        href={href}
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700"
      >
        {buttonText}
        <ArrowRight size={16} />
      </Link>
    </section>
  );
}
