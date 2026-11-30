import type { Metadata } from "next";
import { blogs } from "@/data/blogs";
import { BlogRow } from "@/components/blog-row";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Thoughts, technical explorations, and lessons from building software.",
  alternates: { canonical: "/blogs" },
};

export default function BlogsPage() {
  const est = Math.min(...blogs.map((b) => Number(b.date.slice(0, 4))));

  return (
    <main className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          The journal
        </p>
        <h1 className="mt-3 max-w-4xl text-balance font-serif text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.05] tracking-tight">
          On building things,
          <br className="hidden sm:block" /> and{" "}
          <em className="italic text-accent">thinking</em> about them.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          A collection of thoughts, technical explorations, and lessons from
          building software.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {[
            `${String(blogs.length).padStart(2, "0")} articles`,
            `Est. ${est}`,
          ].map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-border bg-foreground/5 px-3 py-1.5 text-sm text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
      </header>

      <section className="mt-12" aria-label="All writings">
        <ul className="border-t border-border">
          {blogs.map((blog) => (
            <BlogRow key={blog.slug} blog={blog} />
          ))}
        </ul>
      </section>
    </main>
  );
}
