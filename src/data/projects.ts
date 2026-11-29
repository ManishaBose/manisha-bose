export type ProjectKind =
  | "Web app"
  | "AI agent"
  | "AI application"
  | "CLI"
  | "MCP server"
  | "Library";

export type Project = {
  slug: string;
  name: string;
  kind: ProjectKind;
  year: string; // "2025", "2024 – 25", "2025 – now"
  status?: string; // "Live", "In progress"
  description: string; // one line, shown on the card
  stack: string[]; // keep to 3-4 for the card
  highlight?: { value: string; label: string };
  image?: string; // e.g. "/projects/mero-braj.png"; omit to show a placeholder
  featured: boolean;

  // used by the detail page later
  overview: string;
  problem: string;
  role: string;
  features: string[];
  links: { github?: string; live?: string };
};

export const projects: Project[] = [
  {
    slug: "knowledge-assistant-mcp",
    name: "Knowledge Assistant MCP",
    kind: "MCP server",
    year: "2026",
    status: "Live",
    description:
      "An MCP server that equips AI assistants with tools to discover, read, search, and retrieve knowledge from local documents.",
    stack: [
      "Python",
      "MCP SDK",
      "FastMCP",
      "ChromaDB",
      "PyPDF",
      "Sentence Transformers",
    ],
    featured: true,
    overview:
      "A Python-based Model Context Protocol server that exposes local document-management and knowledge-retrieval capabilities as reusable tools for AI assistants. It combines document processing, keyword search, and vector-based semantic retrieval to help assistants find and work with relevant information.",
    problem:
      "AI assistants cannot inherently explore a user's local document collection. Manually locating, reading, and providing relevant information becomes inefficient as document collections grow. This project bridges that gap by exposing structured document operations through MCP tools.",
    role:
      "Independently designed and developed the MCP server, implementing document-processing workflows, knowledge-base indexing, and retrieval capabilities using ChromaDB and semantic embeddings.",
    features: [
      "MCP server exposing document operations through FastMCP",
      "Document discovery and reading for local files",
      "Keyword-based document search with contextual snippets",
      "Semantic search using ChromaDB vector storage",
      "Document chunking and indexing for retrieval",
      "Knowledge-base synchronization and re-indexing",
      "Saving notes and generated content into the knowledge base",
      "PDF, Markdown, and text document support",
    ],
    links: {
      github: "https://github.com/ManishaBose/knowledge-assistant-mcp",
    },
  },
  {
    slug: "ai-chatbot",
    name: "AI Chatbot",
    kind: "AI application",
    year: "2025",
    status: "Live",
    description:
      "A conversational AI chatbot powered by locally running LLMs, with context-aware responses that maintain conversation history.",
    stack: [
      "Python",
      "LangChain",
      "Ollama",
      "Llama 3.1",
    ],
    featured: true,
    overview:
      "A conversational AI application built with Python, LangChain, and Ollama. It uses a locally running Llama 3.1 model to generate responses while maintaining conversation history, allowing interactions to build on previous exchanges.",
    problem:
      "Interacting with language models while retaining conversational context requires managing prompts and conversation history. This project explores building a conversational interface that handles context across multiple interactions.",
    role:
      "Independently designed and developed the application, integrating LangChain with Ollama for local LLM inference and implementing conversation history management for context-aware interactions.",
    features: [
      "Local LLM inference using Ollama and Llama 3.1",
      "Prompt construction and model orchestration using LangChain",
      "Conversation history management for context-aware responses",
      "Interactive command-line chat interface",
    ],
    links: {
      github: "https://github.com/ManishaBose/AI_ChatBot",
    },
  },
  //set image: "/projects/your-file.png"
  // add up to 2 more with featured: false
];

export const featuredProjects = projects.filter((p) => p.featured).slice(0, 2);
export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);