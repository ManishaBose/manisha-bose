export type Blog = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: number;
  tags: string[];
  cover?: string;
};

const allBlogs: Blog[] = [
  {
    slug: "beyond-the-context-window",
    title:
      "Giving AI Assistants Access to the World Beyond Their Context Window",
    excerpt:
      "Language models are only as useful as the information they can access. An exploration of how MCP, semantic search, and document retrieval can bridge the gap between AI assistants and external knowledge.",
    date: "2026-11-30",
    readingTime: 4,
    tags: ["MCP", "AI Engineering", "RAG"],
  },
  {
    slug: "the-architecture-of-simplicity",
    title:
      "The Architecture of Simplicity: Why Good Software Is Often Boring",
    excerpt:
      "In an industry obsessed with new frameworks, abstractions, and architectural patterns, simplicity is an underrated engineering skill. An exploration of the difference between sophisticated software and unnecessarily complicated software.",
    date: "2026-11-24",
    readingTime: 5,
    tags: [
      "Software Architecture",
      "Engineering",
      "System Design",
    ],
  },
];

// Newest first
export const blogs = [...allBlogs].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export const latestBlogs = blogs.slice(0, 2);

export const getBlog = (slug: string) =>
  blogs.find((b) => b.slug === slug);