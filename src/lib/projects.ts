export interface Project {
  slug: string;
  title: string;
  headline: string;
  description: string;
  longDescription: string;
  tech: string[];
  category: string;
  keywords: string[];
  highlights: string[];
  company: string;
  year: string;
}

export const projects: Project[] = [
  {
    slug: "self-healing-content-automation-pipeline",
    title: "Self-Healing Content Automation Pipeline",
    headline:
      "AI-powered multi-agent content pipeline from Monday.com to HubSpot with zero manual intervention",
    description:
      "Architected a self-healing multi-agent content automation system that transforms raw project data from Monday.com into fully SEO-optimized, brand-compliant blog drafts published directly to HubSpot.",
    longDescription: `Architected and deployed a self-healing multi-agent content automation system that transforms raw project data from Monday.com into fully SEO-optimized, brand-compliant blog drafts published directly to HubSpot — with zero manual intervention.

The system uses a sequential multi-agent pipeline with AI-powered guardrails for content quality, SEO optimization, compliance checking, and contextual image generation with alt text.

A checkpoint-based self-healing architecture ensures the system automatically resumes from the last successful stage upon failure, achieving 99%+ pipeline reliability. The pipeline integrates Monday.com, HubSpot, OpenAI, Anthropic, and external APIs via Make.com.`,
    tech: [
      "Make.com",
      "Monday.com",
      "OpenAI",
      "Anthropic",
      "HubSpot API",
      "Multi-Agent Architecture",
    ],
    category: "AI Automation",
    keywords: [
      "content automation",
      "multi-agent pipeline",
      "self-healing AI",
      "HubSpot automation",
    ],
    highlights: [
      "99%+ pipeline reliability with checkpoint-based self-healing",
      "Zero manual intervention end-to-end",
      "AI-powered SEO optimization and compliance checking",
      "Contextual image generation with alt text",
    ],
    company: "Tectanic",
    year: "2025",
  },
  {
    slug: "financial-risk-compliance-rag-system",
    title: "Self-Learning Agentic RAG for Financial Risk & Compliance",
    headline:
      "Enterprise-grade multi-agent RAG system for financial document analysis with adaptive learning",
    description:
      "Developed an enterprise-grade self-learning multi-agent RAG system that analyzes complex financial and regulatory documents to generate structured risk assessments and compliance insights.",
    longDescription: `Developed an enterprise-grade self-learning multi-agent RAG system that analyzes complex financial and regulatory documents to generate structured risk assessments and compliance insights — with adaptive learning from user interactions.

Built specialized AI agents for risk detection, regulatory compliance verification, and executive summarization using LangGraph's stateful agent orchestration. Engineered robust PII protection and security guardrails to ensure sensitive financial data remains secure throughout the pipeline.

The system supports multimodal document ingestion including PDFs, spreadsheets, and scanned documents with OCR processing. A feedback-driven learning loop continuously aligns system outputs with user expectations over time.`,
    tech: [
      "LangGraph",
      "LangChain",
      "OpenAI",
      "Weaviate",
      "Digital Ocean",
      "NGINX",
      "SSL/TLS",
      "FastAPI",
      "Docker",
    ],
    category: "RAG Systems",
    keywords: [
      "financial AI",
      "RAG system",
      "compliance AI",
      "risk assessment AI",
      "multi-agent RAG",
    ],
    highlights: [
      "Specialized agents for risk detection and compliance verification",
      "PII protection and security guardrails",
      "Multimodal document ingestion with OCR",
      "Feedback-driven adaptive learning loop",
    ],
    company: "Tectanic",
    year: "2025",
  },
  {
    slug: "low-latency-voice-ai-system",
    title: "Low-Latency Multi-Agent Voice AI System",
    headline:
      "Real-time voice AI with sub-second response times using novel sandwich architecture",
    description:
      "Engineered a real-time, low-latency multi-agent voice processing system that enables natural AI-powered conversations with sub-second response times for live customer interactions.",
    longDescription: `Engineered a real-time, low-latency multi-agent voice processing system that enables natural AI-powered conversations with sub-second response times — designed for live customer interactions and voice-first AI applications.

Implemented a novel sandwich architecture to orchestrate speech recognition, agent-based reasoning, and response generation in a modular, extensible pipeline. WebSocket-based audio streaming minimizes end-to-end latency, achieving near-real-time voice interactions.

The system is built as a modular microservice architecture, enabling plug-and-play integration of different STT, LLM, and TTS providers.`,
    tech: [
      "LangGraph",
      "LangChain",
      "OpenAI",
      "WebSockets",
      "Digital Ocean",
      "NGINX",
      "SSL/TLS",
      "FastAPI",
      "Docker",
    ],
    category: "Voice AI",
    keywords: [
      "voice AI",
      "real-time AI",
      "low-latency AI",
      "speech recognition",
      "conversational AI",
    ],
    highlights: [
      "Sub-second response times for live conversations",
      "Novel sandwich architecture for speech processing",
      "WebSocket-based audio streaming",
      "Modular microservice architecture with plug-and-play providers",
    ],
    company: "Tectanic",
    year: "2025",
  },
  {
    slug: "hipaa-compliant-healthcare-rag",
    title: "HIPAA-Compliant Agentic RAG for Healthcare",
    headline:
      "Secure multi-agent RAG platform for medical report analysis with HIPAA compliance",
    description:
      "Built a secure, HIPAA-compliant multi-agent RAG system designed to analyze medical reports and produce structured clinical outputs for healthcare providers.",
    longDescription: `Built a secure, HIPAA-compliant multi-agent RAG system designed to analyze medical reports and produce structured clinical outputs — enabling healthcare providers to extract actionable insights from complex medical documentation.

Developed specialized extraction agents for medical report parsing, clinical summarization, and structured data output generation. Implemented comprehensive PII protection, HIPAA security controls, and agent-level guardrails to ensure patient data privacy.

The system supports multimodal input processing including text, PDFs, and medical images for holistic medical document analysis. Deployed on AWS (Lambda + S3) with PgVector for vector storage, ensuring HIPAA-compliant cloud infrastructure.`,
    tech: [
      "LangGraph",
      "LangChain",
      "OpenAI",
      "PgVector",
      "AWS Lambda",
      "AWS S3",
    ],
    category: "Healthcare AI",
    keywords: [
      "healthcare AI",
      "HIPAA compliant AI",
      "medical RAG",
      "clinical AI",
      "healthcare NLP",
    ],
    highlights: [
      "Full HIPAA compliance with PII protection",
      "Specialized medical report parsing agents",
      "Multimodal input: text, PDFs, medical images",
      "AWS Lambda + S3 with PgVector for secure deployment",
    ],
    company: "Tectanic",
    year: "2025",
  },
  {
    slug: "enterprise-rag-chatbot-voice",
    title: "Enterprise RAG Chatbot with Source Citations & Voice",
    headline:
      "Full-stack enterprise RAG chatbot with source attribution and voice interaction",
    description:
      "Developed a full-stack enterprise RAG chatbot that delivers accurate, source-cited answers with direct references to source documents and voice interaction capability.",
    longDescription: `Developed a full-stack enterprise RAG chatbot that delivers accurate, source-cited answers with direct references to source documents — complete with voice interaction capability for hands-free usage.

Built an advanced RAG pipeline using LangGraph and LangChain with ChromaDB for vector storage, supporting multi-format document ingestion (PDFs, DOCX, TXT, CSV). Every AI response includes clickable references to the exact document chunks used, building user trust and verifiability.

Deployed as a production-ready system on Digital Ocean with NGINX, SSL/TLS, PostgreSQL (Neon), and a React.js frontend.`,
    tech: [
      "LangGraph",
      "LangChain",
      "ChromaDB",
      "OpenAI",
      "Digital Ocean",
      "NGINX",
      "SSL/TLS",
      "Neon PostgreSQL",
      "FastAPI",
      "React.js",
    ],
    category: "RAG Systems",
    keywords: [
      "enterprise chatbot",
      "RAG chatbot",
      "source citations AI",
      "voice chatbot",
    ],
    highlights: [
      "Source attribution with clickable document references",
      "Multi-format ingestion: PDFs, DOCX, TXT, CSV",
      "Voice interaction for hands-free usage",
      "Production deployment with NGINX, SSL/TLS",
    ],
    company: "Reporteq Solutions",
    year: "2025",
  },
  {
    slug: "real-estate-ai-assistant",
    title: "AI-Powered Real Estate Intelligence Assistant",
    headline:
      "Natural language property search across millions of records with sub-second response times",
    description:
      "Engineered a high-performance AI assistant for a real estate platform with millions of property records, enabling natural language property discovery and analysis.",
    longDescription: `Engineered a high-performance AI assistant for a real estate platform with millions of property records — enabling buyers to discover, filter, and analyze properties using natural language queries instead of complex search forms.

Built a natural language-to-SQL engine that translates conversational queries into optimized database queries across millions of property records. Supports complex multi-filter queries (price range, location, bedrooms, amenities, etc.) through simple conversational input.

Designed for scale — handles concurrent user sessions while maintaining sub-second query response times against a MySQL database with millions of rows.`,
    tech: [
      "n8n",
      "MySQL",
      "NLP-to-SQL",
      "OpenAI",
      "Real Estate AI",
    ],
    category: "AI Automation",
    keywords: [
      "real estate AI",
      "NLP to SQL",
      "property search AI",
      "conversational database query",
    ],
    highlights: [
      "Natural language to SQL across millions of records",
      "Sub-second query response times",
      "Complex multi-filter conversational queries",
      "Concurrent user session handling at scale",
    ],
    company: "Reporteq Solutions",
    year: "2025",
  },
  {
    slug: "real-time-call-center-ai-copilot",
    title: "Real-Time Call Center AI Co-Pilot",
    headline:
      "Live AI co-pilot for call center agents with real-time response suggestions and post-call automation",
    description:
      "Engineered a real-time AI co-pilot for call center agents that listens to live customer calls, provides instant suggested responses, and automates post-call operations.",
    longDescription: `Engineered a real-time AI co-pilot for call center agents that listens to live customer calls, provides instant suggested responses, and automates post-call operations — reducing average handle time and improving first-call resolution rates.

Built a real-time audio processing pipeline using local Whisper model for speech-to-text and WebSocket streaming for instant AI response delivery. Implemented multi-agent architecture using CrewAI for parallel processing of call analysis, response suggestion, and post-call summarization.

Deployed with local LLaMA model for on-premise inference, ensuring data privacy and zero-latency LLM calls. Secured with JWT authentication and deployed on Digital Ocean with NGINX, SSL, and PostgreSQL.`,
    tech: [
      "LangChain",
      "OpenAI",
      "Whisper",
      "CrewAI",
      "LLaMA",
      "WebSocket",
      "JWT",
      "Digital Ocean",
      "NGINX",
      "SSL/TLS",
      "Neon PostgreSQL",
    ],
    category: "Voice AI",
    keywords: [
      "call center AI",
      "real-time AI",
      "AI co-pilot",
      "speech recognition",
      "customer service AI",
    ],
    highlights: [
      "Real-time audio processing with local Whisper",
      "Multi-agent architecture with CrewAI",
      "On-premise LLaMA inference for data privacy",
      "JWT-secured production deployment",
    ],
    company: "Fantech Labs",
    year: "2024",
  },
  {
    slug: "ai-meeting-assistant-teams",
    title: "Real-Time AI Meeting Assistant for Microsoft Teams",
    headline:
      "Live AI meeting assistant with RAG-based knowledge retrieval and voice output for Teams",
    description:
      "Built an AI-powered meeting assistant that joins Microsoft Teams meetings live, providing real-time assistance, document surfacing, and contextual insights using RAG.",
    longDescription: `Built an AI-powered meeting assistant that joins Microsoft Teams meetings live and provides real-time, voice-enabled assistance to participants — answering questions, surfacing relevant documents, and providing contextual insights using RAG during active meetings.

Integrated Recall.ai for live meeting audio capture and processing within Microsoft Teams. Implemented RAG-based knowledge retrieval so the assistant can answer domain-specific questions in real time using the organization's knowledge base.

Voice output capability enables hands-free, natural interaction during meetings.`,
    tech: ["n8n", "Recall.ai", "RAG", "OpenAI API"],
    category: "AI Automation",
    keywords: [
      "meeting assistant AI",
      "Microsoft Teams AI",
      "real-time meeting AI",
      "RAG meeting assistant",
    ],
    highlights: [
      "Live meeting audio capture via Recall.ai",
      "RAG-based real-time knowledge retrieval",
      "Voice output for hands-free interaction",
      "Microsoft Teams native integration",
    ],
    company: "Tekvix",
    year: "2025",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category: string): Project[] {
  return projects.filter((p) => p.category === category);
}
