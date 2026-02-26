import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Saad Aziz — AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "60px 80px",
          backgroundColor: "#0a0a0a",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              backgroundColor: "#3b82f6",
            }}
          />
          <span
            style={{
              fontSize: "20px",
              color: "#3b82f6",
              fontWeight: 600,
              letterSpacing: "2px",
              textTransform: "uppercase" as const,
            }}
          >
            AI Engineer
          </span>
        </div>
        <h1
          style={{
            fontSize: "64px",
            fontWeight: 700,
            color: "#ffffff",
            lineHeight: 1.1,
            margin: 0,
          }}
        >
          Saad Aziz
        </h1>
        <p
          style={{
            fontSize: "28px",
            color: "#a3a3a3",
            marginTop: "16px",
            lineHeight: 1.4,
          }}
        >
          Building Production-Grade Multi-Agent Systems,
          <br />
          RAG Pipelines & GenAI Infrastructure
        </p>
        <div
          style={{
            display: "flex",
            gap: "16px",
            marginTop: "32px",
          }}
        >
          {["LangChain", "LangGraph", "Python", "OpenAI", "FastAPI", "Docker"].map(
            (tech) => (
              <span
                key={tech}
                style={{
                  fontSize: "16px",
                  color: "#737373",
                  padding: "6px 16px",
                  border: "1px solid #404040",
                  borderRadius: "8px",
                }}
              >
                {tech}
              </span>
            )
          )}
        </div>
      </div>
    ),
    { ...size }
  );
}
