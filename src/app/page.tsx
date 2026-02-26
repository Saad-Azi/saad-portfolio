import Link from "next/link";
import {
  ArrowRight,
  Bot,
  BrainCircuit,
  Database,
  Mic,
  Shield,
  Workflow,
} from "lucide-react";
import { FAQSchema, BreadcrumbSchema } from "@/components/JsonLd";
import { CTA } from "@/components/CTA";
import { SITE_URL } from "@/lib/constants";
import { projects } from "@/lib/projects";

const faqs = [
  {
    question: "What does an AI Engineer do?",
    answer:
      "An AI Engineer designs, builds, and deploys production-grade artificial intelligence systems. This includes developing multi-agent architectures, RAG (Retrieval-Augmented Generation) pipelines, LLM integrations, voice AI systems, and AI automation workflows. Unlike data scientists who focus on research, AI engineers focus on shipping reliable AI products.",
  },
  {
    question: "What technologies does Saad Aziz specialize in?",
    answer:
      "Saad Aziz specializes in LangChain, LangGraph, Python, OpenAI, FastAPI, Docker, AWS, and PostgreSQL with PgVector. He builds multi-agent systems, RAG pipelines, voice AI, and AI automation solutions using production-grade infrastructure.",
  },
  {
    question: "Can I hire Saad Aziz as an AI Engineer?",
    answer:
      "Yes. Saad Aziz is available for AI engineering consulting, contract work, and full-time opportunities. He has delivered production AI systems for healthcare, finance, real estate, and marketing verticals. Contact him at saadaziz.2910@gmail.com.",
  },
  {
    question: "What industries has Saad Aziz built AI systems for?",
    answer:
      "Saad has built production AI systems for healthcare (HIPAA-compliant RAG), financial services (risk & compliance AI), real estate (NLP-to-SQL property search), and marketing (self-healing content automation). Each system is designed for reliability, security, and scale.",
  },
  {
    question: "What is the difference between an AI Engineer and a Data Scientist?",
    answer:
      "An AI Engineer focuses on building and deploying production AI systems — multi-agent pipelines, RAG architectures, API integrations, and infrastructure. A Data Scientist focuses on statistical modeling, experimentation, and analysis. AI Engineers bridge the gap between AI research and production software.",
  },
];

const expertise = [
  {
    icon: BrainCircuit,
    title: "Multi-Agent Systems",
    description:
      "Autonomous agent pipelines using LangGraph and LangChain that orchestrate complex reasoning, tool use, and self-healing workflows.",
  },
  {
    icon: Database,
    title: "RAG & Knowledge Systems",
    description:
      "Production-ready RAG platforms for healthcare, finance, and real estate — processing documents at scale with source attribution.",
  },
  {
    icon: Mic,
    title: "Voice AI Systems",
    description:
      "Real-time multi-agent voice processing with sub-second latency using WebSocket streaming and sandwich architecture.",
  },
  {
    icon: Workflow,
    title: "AI Automation",
    description:
      "Intelligent automation pipelines connecting enterprise tools via n8n, Make.com, and custom orchestration layers.",
  },
  {
    icon: Shield,
    title: "Secure AI Infrastructure",
    description:
      "HIPAA-compliant, containerized AI systems on AWS, Digital Ocean, and GCP with Docker, NGINX, and SSL/TLS.",
  },
  {
    icon: Bot,
    title: "LLM Engineering",
    description:
      "End-to-end LLM integration with OpenAI, Anthropic, and open-source models — prompt engineering, fine-tuning, and evaluation.",
  },
];

const featuredProjects = projects.slice(0, 4);

export default function Home() {
  return (
    <>
      <BreadcrumbSchema
        items={[{ name: "Home", url: SITE_URL }]}
      />
      <FAQSchema faqs={faqs} />

      {/* Hero Section */}
      <section className="mx-auto max-w-5xl px-6 pb-16 pt-20 sm:pt-28">
        <p className="text-sm font-medium uppercase tracking-widest text-blue-600 dark:text-blue-400">
          AI Engineer
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-neutral-900 dark:text-white sm:text-5xl lg:text-6xl">
          I&apos;m Saad Aziz.
          <br />
          <span className="text-blue-600 dark:text-blue-400">
            AI Engineer
          </span>{" "}
          Building Production-Grade AI&nbsp;Systems.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
          I design, build, and deploy{" "}
          <strong>multi-agent systems</strong>,{" "}
          <strong>RAG pipelines</strong>, and{" "}
          <strong>GenAI infrastructure</strong> that solve real business
          problems — from self-healing automation to HIPAA-compliant healthcare
          AI and low-latency voice systems.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            View My Work
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 px-6 py-3 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
          >
            Hire Me
          </Link>
        </div>

        {/* Authority signals */}
        <div className="mt-12 flex flex-wrap gap-6 text-sm text-neutral-500 dark:text-neutral-500">
          <span className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-green-500" />
            2+ Years Production AI Experience
          </span>
          <span>Top 25 / 620 — AgentCraft Hackathon</span>
          <a
  href="https://github.com/NirDiamant/GenAI_Agents"
  target="_blank"
  rel="noopener noreferrer"
  className="cursor-pointer hover:underline"
>
  <span>Open Source Contributor — 20K+ Stars</span>
</a>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="border-t border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900/50">
        <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white sm:text-3xl">
            AI Engineering Expertise
          </h2>
          <p className="mt-3 max-w-2xl text-neutral-600 dark:text-neutral-400">
            Specialized in the full stack of AI engineering — from LLM
            integration and agent orchestration to production deployment and
            infrastructure.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900"
              >
                <item.icon
                  size={24}
                  className="text-blue-600 dark:text-blue-400"
                />
                <h3 className="mt-3 text-base font-semibold text-neutral-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-white sm:text-3xl">
              Featured AI Projects
            </h2>
            <p className="mt-3 text-neutral-600 dark:text-neutral-400">
              Production systems deployed for enterprise clients across
              healthcare, finance, and marketing.
            </p>
          </div>
          <Link
            href="/projects"
            className="hidden items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 sm:flex"
          >
            All Projects <ArrowRight size={14} />
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {featuredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group rounded-xl border border-neutral-200 p-6 transition-colors hover:border-blue-300 dark:border-neutral-800 dark:hover:border-blue-800"
            >
              <span className="text-xs font-medium uppercase tracking-wider text-blue-600 dark:text-blue-400">
                {project.category}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-neutral-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
        <Link
          href="/projects"
          className="mt-6 flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 sm:hidden"
        >
          All Projects <ArrowRight size={14} />
        </Link>
      </section>

      {/* Tech Stack */}
      <section className="border-t border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900/50">
        <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white sm:text-3xl">
            Tech Stack
          </h2>
          <p className="mt-3 text-neutral-600 dark:text-neutral-400">
            Production-tested tools and frameworks I use to build AI systems.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {[
              "Python",
              "LangChain",
              "LangGraph",
              "CrewAI",
              "OpenAI",
              "Anthropic",
              "Hugging Face",
              "FastAPI",
              "Docker",
              "NGINX",
              "AWS",
              "Digital Ocean",
              "GCP",
              "PostgreSQL",
              "PgVector",
              "FAISS",
              "ChromaDB",
              "Weaviate",
              "React.js",
              "n8n",
              "Make.com",
              "WebSockets",
              "Whisper",
            ].map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-sm text-neutral-700 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white sm:text-3xl">
          Frequently Asked Questions
        </h2>
        <div className="mt-8 divide-y divide-neutral-200 dark:divide-neutral-800">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group py-4"
            >
              <summary className="flex cursor-pointer items-center justify-between text-base font-medium text-neutral-900 dark:text-white">
                {faq.question}
                <span className="ml-4 text-neutral-400 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-6 pb-16">
        <CTA />
      </section>
    </>
  );
}
