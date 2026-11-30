import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { blogs, getBlog } from "@/data/blogs";
import { formatDate } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

// One page is generated per entry in data/blogs.ts
export async function generateStaticParams() {
  return blogs.map((blog) => ({ slug: blog.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlog(slug);
  if (!blog) return {};
  return {
    title: blog.title,
    description: blog.excerpt,
    alternates: { canonical: `/blogs/${slug}` },
    openGraph: {
      type: "article",
      title: blog.title,
      description: blog.excerpt,
      url: `/blogs/${slug}`,
      publishedTime: blog.date,
      tags: blog.tags,
    },
  };
}

export default function BlogPost({ params }: Props) {
  return (
    <Suspense fallback={<main className="mx-auto max-w-3xl px-6 py-16" />}>
      <BlogContent params={params} />
    </Suspense>
  );
}

async function BlogContent({ params }: Props) {
  const { slug } = await params;
  const blog = getBlog(slug);
  if (!blog) notFound();
  const { default: Post } = await import(`@/content/blogs/${slug}.mdx`);

  return (
    <main className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
      <Link
        href="/blogs"
        className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
        All writings
      </Link>

      <header className="mt-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          <time dateTime={blog.date}>{formatDate(blog.date)}</time>
          {" · "}
          {blog.readingTime} min read
        </p>
        <h1 className="mt-4 text-balance font-serif text-[clamp(2rem,4.5vw,3.25rem)] font-medium leading-[1.1] tracking-tight">
          {blog.title}
        </h1>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {blog.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-border bg-foreground/5 px-2.5 py-1 text-xs text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-10 border-t border-border pt-10">
        <Post />
      </div>
    </main>
  );
}
