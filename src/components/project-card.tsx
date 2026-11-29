import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  const {
    slug,
    name,
    kind,
    year,
    status,
    description,
    stack,
    highlight,
    image,
  } = project;

  return (
    <Link
      href={`/projects/${slug}`}
      className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      {/* Image frame */}
      <div className="rounded-xl border border-border bg-foreground/5 p-3 transition-colors group-hover:border-accent/50 sm:p-4">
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
      </div>

      {/* Meta line */}
      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          {kind} · {year}
        </p>
        {status && (
          <span className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted">
            {status}
          </span>
        )}
      </div>

      {/* Name */}
      <h3 className="mt-3 flex items-center gap-2 font-serif text-3xl font-medium tracking-tight">
        {name}
        <ArrowUpRight className="size-5 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
      </h3>

      {/* Description */}
      <p className="mt-3 max-w-md leading-relaxed text-muted">{description}</p>

      {/* Stack */}
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {stack.map((tech) => (
          <li
            key={tech}
            className="rounded-full border border-border bg-foreground/5 px-2.5 py-1 text-xs text-muted"
          >
            {tech}
          </li>
        ))}
      </ul>

      {/* Highlight stat */}
      {highlight && (
        <p className="mt-5 flex items-baseline gap-2">
          <span className="font-serif text-2xl">{highlight.value}</span>
          <span className="text-sm text-muted">{highlight.label}</span>
        </p>
      )}
    </Link>
  );
}
