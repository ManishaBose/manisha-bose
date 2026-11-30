import type { Metadata } from "next";
import { blogs } from "@/data/blogs";
import { BlogRow } from "@/components/blog-row";

export const metadata: Metadata = {
  title: "Journal | Manisha",
  description:
    "Thoughts, technical explorations, and lessons from building software.",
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
          <br className="hidden sm:block" />{" "}
          and <em className="italic text-accent">thinking</em> about them.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          A collection of thoughts, technical explorations, and lessons from
          building software. I write to understand things better, question
          assumptions, and make sense of the ever-evolving world of technology.
        </p>
      </header>

      <section className="mt-12" aria-label="All writings">
        <div className="flex items-center justify-between border-b border-border pb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          <p>{String(blogs.length).padStart(2, "0")} articles</p>
          <p>Est. {est}</p>
        </div>
        <div className="flex items-center justify-between border-b border-border py-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
          <h2>All writings</h2>
          <p>Newest first</p>
        </div>
        <ul>
          {blogs.map((blog) => (
            <BlogRow key={blog.slug} blog={blog} />
          ))}
        </ul>
      </section>
    </main>
  );
}
