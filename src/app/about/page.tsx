import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/metadata";
import { BreadcrumbSchema } from "@/components/JsonLd";
import { CTA } from "@/components/CTA";
import { SITE_URL } from "@/lib/constants";
import { Briefcase, GraduationCap, Award, Github } from "lucide-react";

export const metadata: Metadata = generatePageMetadata({
  title: "About Saad Aziz — AI Engineer | GenAI Infrastructure Expert",
  description:
    "Learn about Saad Aziz, an AI Engineer with 2+ years of experience building production-grade multi-agent systems, RAG pipelines, and GenAI infrastructure for healthcare, finance, and enterprise clients.",
  path: "/about",
  keywords: [
    "Saad Aziz",
    "AI Engineer biography",
    "GenAI Infrastructure Engineer",
    "AI Engineer Pakistan",
    "LangChain expert",
  ],
});

const experience = [
  {
    company: "Tectanic",
    role: "GenAI Infrastructure Engineer",
    type: "Full-time",
    period: "October 2025 — Present",
    location: "Lahore, Pakistan",
    description:
      "Designing, building, and deploying production-grade GenAI infrastructure and multi-agent systems for enterprise AI applications. Leading development of agentic RAG platforms, real-time voice AI pipelines, and self-healing automation systems across healthcare, finance, and marketing verticals.",
  },
  {
    company: "Tekvix",
    role: "AI Engineer",
    type: "Part-time",
    period: "February 2025 — January 2026",
    location: "Lahore, Pakistan (Remote)",
    description:
      "Delivered end-to-end AI automation solutions and intelligent assistant systems for enterprise clients, specializing in no-code/low-code AI workflow orchestration using n8n and custom integrations with Microsoft Teams, Asana, and Harvest.",
  },
  {
    company: "Reporteq Solutions",
    role: "AI Engineer",
    type: "Full-time",
    period: "March 2025 — October 2025",
    location: "Lahore, Pakistan",
    description:
      "Led the development of production AI systems including RAG chatbots, internet-augmented knowledge assistants, and database-driven AI solutions for enterprise clients across real estate, research, and customer service verticals.",
  },
  {
    company: "Fantech Labs",
    role: "Software Engineer",
    type: "Full-time",
    period: "January 2024 — March 2025",
    location: "Okara, Punjab, Pakistan",
    description:
      "Full-stack AI software engineer responsible for designing and deploying intelligent conversational systems, NLP-powered database interfaces, and real-time AI-assisted customer service tools. Progressed from Trainee to Software Engineer within 4 months.",
  },
  {
    company: "Teglax",
    role: "Software Engineering Intern",
    type: "Internship",
    period: "July 2023 — December 2023",
    location: "Remote",
    description:
      "Completed a 6-month software engineering internship focused on foundational programming, API development, and understanding production software engineering workflows.",
  },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "About", url: `${SITE_URL}/about` },
        ]}
      />

      <section className="mx-auto max-w-3xl px-6 pb-16 pt-20 sm:pt-24">
        <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white sm:text-4xl">
          About <span className="text-blue-600 dark:text-blue-400">Saad Aziz</span>
        </h1>
        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-500">
          AI Engineer · GenAI Infrastructure · Multi-Agent Systems
        </p>

        <article className="mt-8 space-y-6 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
          <p>
            I&apos;m an <strong>AI Engineer</strong> with over 2 years of hands-on
            experience building production-grade AI systems that solve real
            business problems. I specialize in <strong>multi-agent systems</strong>,{" "}
            <strong>Retrieval-Augmented Generation (RAG)</strong>, and{" "}
            <strong>GenAI infrastructure</strong> — turning complex AI concepts
            into reliable, containerized, and secure systems that deliver
            measurable business impact.
          </p>
          <p>
            My work sits at the intersection of AI engineering and
            infrastructure. I&apos;ve built self-healing content automation
            pipelines, HIPAA-compliant healthcare RAG platforms, low-latency
            voice AI systems, and financial risk analysis tools — all deployed in
            production serving real enterprise clients.
          </p>
          <p>
            I&apos;m an active <strong>open-source contributor</strong> to{" "}
            <a
              href="https://github.com/NirDiamant/GenAI_Agents"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline underline-offset-2 hover:text-blue-700 dark:text-blue-400"
            >
              GenAI_Agents
            </a>{" "}
            (20,000+ stars on GitHub), and ranked <strong>Top 25 out of 620
            participants</strong> at the AgentCraft Hackathon by Diamant AI.
          </p>
        </article>

        {/* Experience Timeline */}
        <section className="mt-16">
          <h2 className="flex items-center gap-2 text-xl font-bold text-neutral-900 dark:text-white">
            <Briefcase size={20} className="text-blue-600 dark:text-blue-400" />
            Professional Experience
          </h2>
          <div className="mt-6 space-y-8">
            {experience.map((exp) => (
              <div key={`${exp.company}-${exp.role}`} className="relative border-l-2 border-neutral-200 pl-6 dark:border-neutral-800">
                <div className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-blue-600 dark:bg-blue-400" />
                <h3 className="text-base font-semibold text-neutral-900 dark:text-white">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  {exp.company} · {exp.type}
                </p>
                <p className="text-xs text-neutral-500 dark:text-neutral-500">
                  {exp.period} · {exp.location}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mt-16">
          <h2 className="flex items-center gap-2 text-xl font-bold text-neutral-900 dark:text-white">
            <GraduationCap size={20} className="text-blue-600 dark:text-blue-400" />
            Education
          </h2>
          <div className="mt-4 rounded-xl border border-neutral-200 p-6 dark:border-neutral-800">
            <h3 className="font-semibold text-neutral-900 dark:text-white">
              Bachelor of Science in Computer Science
            </h3>
            <p className="text-sm text-blue-600 dark:text-blue-400">
              University of Okara · 2020 — 2024
            </p>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
              Relevant Coursework: Data Structures & Algorithms, Artificial
              Intelligence, Database Management Systems, Software Engineering,
              Computer Networks, Operating Systems
            </p>
          </div>
        </section>

        {/* Achievements */}
        <section className="mt-16">
          <h2 className="flex items-center gap-2 text-xl font-bold text-neutral-900 dark:text-white">
            <Award size={20} className="text-blue-600 dark:text-blue-400" />
            Achievements
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-neutral-200 p-6 dark:border-neutral-800">
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                Top 25
              </p>
              <p className="mt-1 text-sm font-medium text-neutral-900 dark:text-white">
                AgentCraft Hackathon
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                Out of 620 participants · Diamant AI · November 2024
              </p>
            </div>
            <div className="rounded-xl border border-neutral-200 p-6 dark:border-neutral-800">
              <div className="flex items-center gap-2">
                <Github size={20} className="text-blue-600 dark:text-blue-400" />
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  20K+
                </p>
              </div>
              <p className="mt-1 text-sm font-medium text-neutral-900 dark:text-white">
                GitHub Stars
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                Contributor to GenAI_Agents open-source repository
              </p>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="mt-16">
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
            Core Skills
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "Python",
              "LangChain",
              "LangGraph",
              "CrewAI",
              "OpenAI",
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
              "RAG",
              "Multi-Agent Systems",
              "LLMs",
              "NLP",
              "Prompt Engineering",
              "CI/CD",
              "Git",
              "Linux",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-neutral-200 px-3 py-1 text-xs text-neutral-600 dark:border-neutral-700 dark:text-neutral-400"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-16">
          <CTA
            title="Want to Work Together?"
            description="I'm open to AI engineering consulting, contract work, and full-time opportunities. Let's discuss how I can help you build production-grade AI systems."
          />
        </section>
      </section>
    </>
  );
}
