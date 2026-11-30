export type ProjectKind =
  | "Web app"
  | "AI agent"
  | "AI application"
  | "CLI"
  | "MCP server"
  | "Library";

export type ProjectStatus =
  | "Live"
  | "Completed"
  | "In progress";

export type ProjectContext =
  | "Personal Project"
  | "Academic Project"
  | "Client Project";

export type Project = {
  slug: string;
  name: string;
  demonstrates: string;
  kind: ProjectKind;
  year: string;
  status?: string;
  context?: ProjectContext;

  // Used by the home page and projects listing
  description: string;
  stack: string[];
  highlight?: {
    value: string;
    label: string;
  };
  image?: string;
  featured: boolean;

  // Used by individual project detail pages
  overview: string;
  problem: string;
  role: string;
  features: string[];

  links: {
    github?: string;
    live?: string;
  };
};

export const projects: Project[] = [
  // --------------------------------------------------
  // 01. Knowledge Assistant MCP
  // --------------------------------------------------
  {
    slug: "knowledge-assistant-mcp",
    name: "Knowledge Assistant MCP",
    image: "/projects/knowledge-assistant-mcp.png",
    demonstrates: "AI infrastructure, backend engineering, retrieval systems",
    kind: "MCP server",
    year: "2026",
    status: "Completed",
    context: "Personal Project",

    description:
      "An MCP server that extends AI assistants with local document access, semantic search, and knowledge retrieval capabilities.",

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
      "A Python-based Model Context Protocol server that enables AI assistants to interact with local document collections through a structured set of reusable tools. The system combines document processing, keyword-based search, and vector-based semantic retrieval, providing an interface between AI assistants and external knowledge sources.",

    problem:
      "AI assistants are limited by the information available within their conversational context and cannot inherently navigate a user's local document collection. As knowledge bases grow, manually discovering, reading, and supplying relevant information becomes increasingly inefficient. This project addresses that limitation by exposing document operations and retrieval capabilities through a standardized protocol.",

    role:
      "Independently designed and developed the MCP server, defining its tool interfaces, implementing document-processing workflows, and building the indexing and retrieval pipeline using semantic embeddings and ChromaDB.",

    features: [
      "Protocol-based tool integration using MCP and FastMCP",
      "Local document discovery and content retrieval",
      "Keyword search with contextual result snippets",
      "Vector-based semantic search using ChromaDB",
      "Document chunking and embedding generation for retrieval",
      "Knowledge-base synchronization and re-indexing",
      "Persistence of notes and AI-generated content",
      "Support for PDF, Markdown, and plain-text documents",
    ],

    links: {
      github:
        "https://github.com/ManishaBose/knowledge-assistant-mcp",
    },
  },

  // --------------------------------------------------
  // 02. ExamBit
  // --------------------------------------------------
  {
    slug: "exambit",
    image: "/projects/exambit.png",
    name: "ExamBit",
    demonstrates: "Full-stack architecture, complex workflows, leadership",
    kind: "Web app",
    year: "2025",
    status: "Completed",
    context: "Academic Project",

    description:
      "A full-stack examination platform supporting role-based access, configurable assessments, student registration, and result analytics.",

    stack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "SendGrid",
      "ExcelJS",
    ],

    featured: false,

    overview:
      "An online examination and assessment platform developed as a final-year engineering project. ExamBit brings together administrative controls, supervisor-managed examinations, student participation, assignment management, and result reporting within a single full-stack application. The platform supports distinct workflows for administrators, supervisors, and students.",

    problem:
      "Conducting examinations digitally involves coordinating multiple workflows, including user permissions, assessment creation, student registration, examination configuration, and result evaluation. Managing these responsibilities across disconnected tools introduces unnecessary complexity for educational institutions. ExamBit brings these workflows together within a unified application.",

    role:
      "Led the development of the final-year project, personally implementing most of the application while taking primary responsibility for coordinating the team, guiding technical implementation, and integrating contributions into a cohesive system.",

    features: [
      "Role-based access for administrators, supervisors, and students",
      "Supervisor approval and permission management",
      "Objective assessments and PDF-based subjective examinations",
      "Configurable examination duration and monitoring options",
      "Student registration and email-based examination access",
      "Student groups and assignment management",
      "Graphical result analysis and Excel-based report exports",
      "JWT-based authentication and MongoDB-backed persistence",
    ],

    links: {
      github:
        "https://github.com/ManishaBose/ExamBit_FinalYearProject",
      live: "https://exam-bit-final-year-project.vercel.app",
    },
  },

  // --------------------------------------------------
  // 03. AI Chatbot
  // --------------------------------------------------
  {
    slug: "ai-chatbot",
    image: "/projects/ai-chatbot.png",
    name: "AI Chatbot",
    demonstrates: "LLM integration and context management",
    kind: "AI application",
    year: "2025",
    status: "Completed",
    context: "Personal Project",

    description:
      "A conversational AI application with local LLM inference and conversation history management for context-aware interactions.",

    stack: [
      "Python",
      "LangChain",
      "Ollama",
      "Llama 3.1",
    ],

    featured: true,

    overview:
      "A terminal-based conversational AI application built using Python, LangChain, and Ollama. The application runs a Llama 3.1 model locally and incorporates previous exchanges into subsequent interactions, enabling multi-turn conversations without relying on a hosted LLM API.",

    problem:
      "Individual language model requests do not inherently retain the context of previous interactions. Building a conversational application requires managing conversation history, constructing contextual prompts, and orchestrating model inference. This project explores those challenges through a locally hosted conversational interface.",

    role:
      "Independently designed and developed the application, integrating LangChain with Ollama, implementing prompt orchestration and conversation history management, and building the interactive command-line interface.",

    features: [
      "Local LLM inference using Ollama and Llama 3.1",
      "Prompt construction and orchestration through LangChain",
      "Conversation history management across multiple interactions",
      "Context-aware multi-turn conversations",
      "Interactive command-line interface",
      "Model inference without dependency on hosted LLM APIs",
    ],

    links: {
      github: "https://github.com/ManishaBose/AI_ChatBot",
    },
  },

  // --------------------------------------------------
  // 04. Books Read
  // --------------------------------------------------
  {
    slug: "books-read",
    image: "/projects/books-read.png",
    name: "Books Read",
    demonstrates: "Backend fundamentals, SQL, API integration",
    kind: "Web app",
    year: "2024",
    status: "Completed",
    context: "Personal Project",

    description:
      "A full-stack digital bookshelf combining relational data management, server-side rendering, and external book API integration.",

    stack: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "EJS",
      "Bootstrap",
      "Open Library API",
    ],

    featured: false,

    overview:
      "A full-stack web application designed to organize and showcase a personal reading collection, including book reviews, ratings, and reading notes. The application uses an Express.js backend, PostgreSQL for persistent storage, and EJS for server-rendered views, while integrating the Open Library API for book imagery and metadata.",

    problem:
      "Maintaining a growing collection of books, personal reviews, ratings, and reading notes requires an organized way to store and present information. This project combines my interest in reading with an exploration of backend development, relational databases, and third-party API integration.",

    role:
      "Independently designed and developed the full-stack application, implementing server-side routing, PostgreSQL integration, dynamic page rendering, external API integration, and the responsive user interface. Deployed the application on Render.",

    features: [
      "Relational data persistence using PostgreSQL",
      "Server-side application logic using Node.js and Express.js",
      "Dynamic HTML rendering with EJS templates",
      "External book metadata and cover image integration",
      "Individual book pages with personal reviews and ratings",
      "Responsive interface built with Bootstrap and CSS",
      "Cloud deployment using Render",
    ],

    links: {
      github: "https://github.com/ManishaBose/Books_Read",
      live: "https://books-read-xfo8.onrender.com",
    },
  },

  // --------------------------------------------------
  // 05. Pledge Enterprise
  // --------------------------------------------------
  {
    slug: "pledge-enterprise",
    image: "/projects/pledge-enterprise.png",
    name: "Pledge Enterprise",
    demonstrates: "Frontend engineering and client delivery",
    kind: "Web app",
    year: "2026",
    status: "Completed",
    context: "Client Project",

    description:
      "A responsive company website built with Next.js and TypeScript to establish a digital presence and showcase orthopedic and surgical products.",

    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vercel",
    ],

    featured: false,

    overview:
      "A client website developed for Pledge Enterprise to present its orthopedic aids and surgical product offerings through a modern digital interface. Built using Next.js, TypeScript, and Tailwind CSS, the project focuses on structured content presentation, reusable frontend components, and responsive layouts across devices.",

    problem:
      "A company's digital presence needs to communicate its identity and product offerings clearly while remaining accessible across different devices. The project addresses this requirement through a dedicated website that organizes company and product information into a cohesive browsing experience.",

    role:
      "Independently developed the client website, taking responsibility for frontend architecture, component implementation, responsive layouts, styling, content presentation, and deployment.",

    features: [
      "Next.js application architecture",
      "Type-safe frontend development using TypeScript",
      "Reusable React component structure",
      "Responsive layouts using Tailwind CSS",
      "Structured presentation of company and product information",
      "Deployment on Vercel",
    ],

    links: {
      github:
        "https://github.com/ManishaBose/pledge-enterprise",
      live: "https://pledge-enterprise.vercel.app",
    },
  },
];

// Projects displayed on the home page
export const featuredProjects = projects
  .filter((p) => p.featured)
  .slice(0, 2);

// Retrieve an individual project by its route slug
export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);