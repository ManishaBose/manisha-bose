export type Blog = {
  slug: string;
  title: string;
  excerpt: string; // 1-2 sentences, shown on the card
  date: string; // ISO format: "2025-11-02"
  readingTime: number; // minutes
  tags: string[]; // keep to 2-3
  cover?: string; // e.g. "/blogs/my-post.png"; omit for a text-only card
};

const allBlogs: Blog[] = [
  {
    slug: "first-post",
    title: "A title that says what the post is about",
    excerpt:
      "One or two sentences that tell the reader what they'll learn and why it's worth their time.",
    date: "2025-11-02",
    readingTime: 6,
    tags: ["Next.js", "Architecture"],
  },
  {
    slug: "second-post",
    title: "Another post title",
    excerpt: "One or two sentences on what this post covers.",
    date: "2025-09-18",
    readingTime: 4,
    tags: ["AI Agents", "Python"],
  },
];

// newest first
export const blogs = [...allBlogs].sort((a, b) =>
  b.date.localeCompare(a.date),
);
export const latestBlogs = blogs.slice(0, 2);
export const getBlog = (slug: string) => blogs.find((b) => b.slug === slug);