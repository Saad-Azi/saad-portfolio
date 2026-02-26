import { SITE_URL, PERSON } from "@/lib/constants";

interface JsonLdProps {
  data: Record<string, unknown> | Record<string, unknown>[];
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function PersonSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSON.name,
    jobTitle: PERSON.jobTitle,
    alternateName: PERSON.alternateName,
    email: PERSON.email,
    url: PERSON.url,
    image: PERSON.image,
    sameAs: PERSON.sameAs,
    description: PERSON.description,
    knowsAbout: PERSON.knowsAbout,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: PERSON.alumniOf.name,
      url: PERSON.alumniOf.url,
    },
    worksFor: {
      "@type": "Organization",
      name: PERSON.worksFor.name,
      url: PERSON.worksFor.url,
    },
    hasOccupation: {
      "@type": "Occupation",
      name: "AI Engineer",
      occupationLocation: { "@type": "Country", name: "Pakistan" },
      skills:
        "LangChain, LangGraph, Python, RAG, Multi-Agent Systems, LLMs, FastAPI, Docker, AWS",
    },
  };
  return <JsonLd data={schema} />;
}

export function WebSiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: PERSON.name,
    url: SITE_URL,
    description: PERSON.description,
    author: {
      "@type": "Person",
      name: PERSON.name,
      url: PERSON.url,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/blog?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
  return <JsonLd data={schema} />;
}

export function FAQSchema({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
  return <JsonLd data={schema} />;
}

export function ArticleSchema({
  title,
  description,
  url,
  image,
  datePublished,
  dateModified,
}: {
  title: string;
  description: string;
  url: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    image: image || `${SITE_URL}/og-default.png`,
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      "@type": "Person",
      name: PERSON.name,
      url: PERSON.url,
    },
    publisher: {
      "@type": "Person",
      name: PERSON.name,
      url: PERSON.url,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
  return <JsonLd data={schema} />;
}

export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
  return <JsonLd data={schema} />;
}

export function ServiceSchema({
  name,
  description,
}: {
  name: string;
  description: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: {
      "@type": "Person",
      name: PERSON.name,
      url: PERSON.url,
    },
    areaServed: "Worldwide",
    serviceType: "AI Engineering",
  };
  return <JsonLd data={schema} />;
}
