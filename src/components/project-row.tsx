import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";

type Props = { project: Project; index: number };

export function ProjectRow({ project, index }: Props) {
  const {
    slug,
    name,
    kind,
    year,
    status,
    context,
    description,
    demonstrates,
    stack,
    image,
    links,
  } = project;

  const flip = index % 2 === 1;

  return (
    <article
      id={slug}
      className="grid scroll-mt-24 items-center gap-8 py-12 md:grid-cols-2 md:gap-14 md:py-16"
    >
      {/* Image */}
      <Link
        href={`/projects/${slug}`}
        aria-label={`${name} case study`}
        className={`group block rounded-xl border border-border bg-foreground/5 p-3 transition-colors hover:border-accent/50 sm:p-4 ${
          flip ? "md:order-last" : ""
        }`}
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-md border border-border bg-background">
          {image ? (
            <Image
              src={image}
              alt={`${name} screenshot`}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="grid h-full place-items-center font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Screenshot soon
            </div>
          )}
        </div>
      </Link>

      {/* Details */}
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          {String(index + 1).padStart(2, "0")} · {kind} · {year}
        </p>

        <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
          <Link
            href={`/projects/${slug}`}
            className="group inline-flex items-center gap-2 transition-colors hover:text-accent"
          >
            {name}
            <ArrowUpRight className="size-5 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
          </Link>
        </h2>

        {(status || context) && (
          <ul className="mt-3 flex flex-wrap gap-2">
            {[status, context].filter(Boolean).map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}

        <p className="mt-4 max-w-xl leading-relaxed text-muted">{description}</p>

        <p className="mt-4 text-sm">
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
            Demonstrates
          </span>
          <span className="mt-1 block">{demonstrates}</span>
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border bg-foreground/5 px-2.5 py-1 text-xs text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <Link
            href={`/projects/${slug}`}
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-accent px-4 font-medium text-background transition-opacity hover:opacity-90"
          >
            Case study
            <ArrowUpRight className="size-3.5" />
          </Link>
          {links.live && (
            <a
              href={links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
            >
              Live site
              <ExternalLink className="size-3.5" />
            </a>
          )}
          {links.github && (
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
            >
              GitHub
              <ExternalLink className="size-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
