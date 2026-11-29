import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Blog } from "@/data/blogs";
import { formatDate } from "@/lib/format";

export function BlogCard({ blog }: { blog: Blog }) {
  const { slug, title, excerpt, date, readingTime, tags, cover } = blog;

  return (
    <Link
      href={`/blogs/${slug}`}
      className="group flex h-full flex-col rounded-xl border border-border bg-foreground/5 p-5 transition-colors hover:border-accent/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:p-6"
    >
      {cover && (
        <div className="relative mb-5 aspect-[16/9] overflow-hidden rounded-md border border-border bg-background">
          <Image
            src={cover}
            alt=""
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      )}

      {/* Meta */}
      <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
        <time dateTime={date}>{formatDate(date)}</time>
        {" · "}
        {readingTime} min read
      </p>

      {/* Title */}
      <h3 className="mt-4 flex items-start justify-between gap-3 font-serif text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
        {title}
        <ArrowUpRight className="mt-1.5 size-5 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
      </h3>

      {/* Excerpt */}
      <p className="mt-3 leading-relaxed text-muted">{excerpt}</p>

      {/* Tags: pushed to the bottom so cards line up in the grid */}
      <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
        {tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-border bg-foreground/5 px-2.5 py-1 text-xs text-muted"
          >
            {tag}
          </li>
        ))}
      </ul>
    </Link>
  );
}
