import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/metadata";
import {
  BreadcrumbSchema,
  FAQSchema,
  ServiceSchema,
} from "@/components/JsonLd";
import { CTA } from "@/components/CTA";
import { SITE_URL } from "@/lib/constants";
import {
  BrainCircuit,
  Database,
  Mic,
  Workflow,
  Shield,
  Bot,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = generatePageMetadata({
  title: "AI Engineering Services — Hire an Expert AI Engineer",
  description:
    "Hire Saad Aziz for AI engineering services: multi-agent systems, RAG pipelines, voice AI, LLM integration, AI automation, and secure GenAI infrastructure. Production-grade solutions.",
  path: "/services",
  keywords: [
    "hire AI engineer",
    "AI engineering services",
    "AI consulting",
    "RAG development services",
    "multi-agent system development",
    "AI automation services",
    "LLM integration services",
  ],
});

const services = [
  {
    icon: BrainCircuit,
    title: "Multi-Agent System Development",
    description:
      "Design and build autonomous multi-agent pipelines using LangGraph and LangChain. Self-healing workflows, complex reasoning chains, and tool-use orchestration for enterprise applications.",
    deliverables: [
      "Agent architecture design",
      "LangGraph/LangChain implementation",
      "Self-healing workflow pipelines",
      "Tool integration and orchestration",
      "Production deployment and monitoring",
    ],
  },
  {
    icon: Database,
    title: "RAG Pipeline Development",
    description:
      "Build production-ready Retrieval-Augmented Generation systems with source attribution, multimodal ingestion, and enterprise-grade security including HIPAA compliance.",
    deliverables: [
      "RAG architecture design",
      "Vector database setup (PgVector, ChromaDB, FAISS, Weaviate)",
      "Document ingestion pipeline",
      "Source citation and attribution",
      "Security and compliance implementation",
    ],
  },
  {
    icon: Mic,
    title: "Voice AI Systems",
    description:
      "Engineer real-time voice AI with sub-second latency. Speech-to-text, agent-based reasoning, and text-to-speech in modular microservice architectures.",
    deliverables: [
      "Real-time audio processing pipeline",
      "STT/TTS provider integration",
      "WebSocket streaming infrastructure",
      "Low-latency optimization",
      "Microservice architecture",
    ],
  },
  {
    icon: Workflow,
    title: "AI Automation & Integration",
    description:
      "Connect your business tools with intelligent AI automation. Custom workflows using n8n, Make.com, and bespoke orchestration layers that eliminate manual processes.",
    deliverables: [
      "Workflow automation design",
      "n8n/Make.com implementation",
      "API integration (HubSpot, Asana, Teams, etc.)",
      "Content automation pipelines",
      "Monitoring and error handling",
    ],
  },
  {
    icon: Shield,
    title: "AI Infrastructure & DevOps",
    description:
      "Deploy and maintain secure, containerized AI systems on AWS, Digital Ocean, or GCP. Docker, NGINX, SSL/TLS, FastAPI — production-grade infrastructure.",
    deliverables: [
      "Cloud infrastructure setup (AWS, DO, GCP)",
      "Docker containerization",
      "NGINX reverse proxy with SSL/TLS",
      "CI/CD pipeline setup",
      "Monitoring and scaling",
    ],
  },
  {
    icon: Bot,
    title: "LLM Integration & Consulting",
    description:
      "End-to-end LLM integration with OpenAI, Anthropic, and open-source models. Prompt engineering, evaluation frameworks, and cost optimization strategies.",
    deliverables: [
      "LLM selection and evaluation",
      "Prompt engineering and optimization",
      "Fine-tuning and evaluation pipelines",
      "Cost optimization strategies",
      "API integration and rate limiting",
    ],
  },
];

const serviceFaqs = [
  {
    question: "How do I hire Saad Aziz as an AI Engineer?",
    answer:
      "You can reach out via the contact form or email saadaziz.2910@gmail.com. I offer consulting, contract, and full-time engagement models depending on your needs.",
  },
  {
    question: "What is the typical timeline for an AI project?",
    answer:
      "Timelines vary by complexity. A RAG chatbot can be delivered in 2-4 weeks. Multi-agent systems typically take 4-8 weeks. Complex voice AI or infrastructure projects may take 8-12 weeks. I provide detailed timelines after an initial consultation.",
  },
  {
    question: "Do you work with startups or only enterprise clients?",
    answer:
      "I work with both. I've delivered AI systems for startups and mid-size companies across healthcare, finance, real estate, and marketing. Every engagement is scoped to match your budget and requirements.",
  },
  {
    question: "Can you build HIPAA-compliant AI systems?",
    answer:
      "Yes. I have direct experience building HIPAA-compliant RAG platforms for healthcare providers, including PII protection, security guardrails, and compliant cloud infrastructure on AWS.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Services", url: `${SITE_URL}/services` },
        ]}
      />
      <FAQSchema faqs={serviceFaqs} />
      <ServiceSchema
        name="AI Engineering Services"
        description="Production-grade AI engineering services including multi-agent systems, RAG pipelines, voice AI, and GenAI infrastructure by Saad Aziz."
      />

      <section className="mx-auto max-w-5xl px-6 pb-16 pt-20 sm:pt-24">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
          AI Engineering Services
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
          I help companies design, build, and deploy production-grade AI systems.
          From multi-agent architectures to HIPAA-compliant RAG platforms — every
          solution is engineered for reliability, security, and scale.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-xl border border-neutral-200 p-6 dark:border-neutral-800"
            >
              <service.icon
                size={24}
                className="text-blue-600 dark:text-blue-400"
              />
              <h2 className="mt-3 text-base font-semibold text-neutral-900 dark:text-white">
                {service.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {service.description}
              </p>
              <ul className="mt-4 space-y-1.5">
                {service.deliverables.map((d) => (
                  <li
                    key={d}
                    className="flex items-start gap-2 text-xs text-neutral-500 dark:text-neutral-500"
                  >
                    <span className="mt-1 inline-block h-1 w-1 shrink-0 rounded-full bg-blue-500" />
                    {d}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Process */}
        <section className="mt-20">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
            How I Work
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-4">
            {[
              {
                step: "01",
                title: "Discovery",
                desc: "Understand your requirements, constraints, and desired outcomes.",
              },
              {
                step: "02",
                title: "Architecture",
                desc: "Design the system architecture, select tools, and plan the pipeline.",
              },
              {
                step: "03",
                title: "Build",
                desc: "Develop, test, and iterate on the AI system with regular check-ins.",
              },
              {
                step: "04",
                title: "Deploy",
                desc: "Production deployment with monitoring, documentation, and handoff.",
              },
            ].map((phase) => (
              <div key={phase.step}>
                <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {phase.step}
                </span>
                <h3 className="mt-2 text-sm font-semibold text-neutral-900 dark:text-white">
                  {phase.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-20">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 divide-y divide-neutral-200 dark:divide-neutral-800">
            {serviceFaqs.map((faq) => (
              <details key={faq.question} className="group py-4">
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

        <section className="mt-16">
          <CTA
            title="Let's Build Your AI System"
            description="Tell me about your project and I'll respond within 24 hours with a tailored approach."
            buttonText="Get in Touch"
          />
        </section>
      </section>
    </>
  );
}
