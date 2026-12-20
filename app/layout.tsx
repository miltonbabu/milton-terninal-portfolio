import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { jsonLd } from "./terminal-content";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const description =
  "Md. Milton Babu is a final-year BSc Computer Science student at NCWU, Zhengzhou, building agentic AI, multi-agent systems, multimodal LLM and GraphRAG applications end to end. Open to AI and software internships, and applying for a fully funded Master's in CS / AI for 2027.";

export const metadata: Metadata = {
  metadataBase: new URL("https://milton-portfolio-terminal.vercel.app"),
  alternates: { canonical: "/" },
  title: "Md. Milton Babu — AI Engineer | Agentic AI, Multi-Agent Systems & GraphRAG",
  description,
  keywords: [
    "Md. Milton Babu", "Milton Babu", "AI engineer", "agentic AI", "AI agents",
    "multi-agent systems", "multimodal LLMs", "LLM reasoning", "GraphRAG", "RAG",
    "knowledge graph", "AI infrastructure", "Python", "PyTorch", "Transformers",
    "NCWU", "Zhengzhou", "computer science", "AI internship", "software internship",
    "Master's in AI 2027", "GraphCite", "StudyKit Agents", "NCWU StyleHub", "LLM APIs","AI agents","multi-agent systems","knowledge graphs","embeddings","ChromaDB","Neo4j","BM25","MCP","Model Context Protocol","Claude Code","agent evaluation","Java","TypeScript","JavaScript","SQL","DSA","React","Next.js","FastAPI","Spring Boot","REST APIs","Streamlit","PostgreSQL","MySQL","Supabase","SQLite","Linux","Docker","Git","GitHub","Vercel","AWS","AI Agent Engineer","LLM Engineer","Forward Deployed Engineer","FDE","Full Stack Developer","AI Infrastructure Engineer",
  ],
  authors: [{ name: "Md. Milton Babu" }],
  creator: "Md. Milton Babu",
  robots: { index: true, follow: true },
  applicationName: "Md. Milton Babu — Terminal Portfolio",
  openGraph: {
    type: "profile",
    siteName: "Md. Milton Babu",
    title: "Md. Milton Babu — AI Engineer | Agentic AI, Multi-Agent Systems & GraphRAG",
    description,
    locale: "en_US",
    url: "https://milton-portfolio-terminal.vercel.app/",
  },
  twitter: {
    card: "summary",
    title: "Md. Milton Babu — AI Engineer | Agentic AI, Multi-Agent Systems & GraphRAG",
    description,
  },
  other: { "theme-color": "#0a0e14", "color-scheme": "dark" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jetbrainsMono.className} suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
