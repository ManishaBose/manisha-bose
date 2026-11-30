import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Blog } from "@/data/blogs";

const formatDate = (date: string) =>
  new Date(date + "T00:00:00Z").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

export function BlogRow({ blog }: { blog: Blog }) {
  const { slug, title, excerpt, date, readingTime, tags } = blog;

  return (
    <li className="border-b border-border">
      <Link
        href={`/blogs/${slug}`}
        className="group grid gap-3 py-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:grid-cols-[11rem_1fr_auto] md:gap-8"
      >
        <div className="font-mono text-xs uppercase leading-relaxed tracking-[0.15em] text-muted">
          <time dateTime={date} className="block text-foreground/80">
            {formatDate(date)}
          </time>
          <p className="mt-1.5">{readingTime} min read</p>
        </div>

        <div>
          <h2 className="max-w-2xl text-balance font-serif text-2xl font-medium leading-snug tracking-tight transition-colors group-hover:text-accent sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-muted">{excerpt}</p>
          <p className="mt-4 text-sm text-muted">{tags.join(" · ")}</p>
        </div>

        <ArrowUpRight
          aria-hidden="true"
          className="hidden size-6 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent md:block"
        />
      </Link>
    </li>
  );
}
