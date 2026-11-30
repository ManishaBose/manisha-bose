import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects, getProject } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

// One page is generated per entry in data/projects.ts
export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title: project.name,
      description: project.description,
      url: `/projects/${slug}`,
    },
  };
}

export default function ProjectPage({ params }: Props) {
  return (
    <Suspense fallback={<main className="mx-auto max-w-3xl px-6 py-16" />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

const pill =
  "rounded-full border border-border bg-foreground/5 px-3 py-1.5 text-sm text-muted";

function Section({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
        {label}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

const body = "text-base leading-[1.8] text-foreground/85 sm:text-lg";

async function ProjectContent({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { default: Writeup } = await import(`@/content/projects/${slug}.mdx`);

  const meta = [project.kind, project.year, project.status, project.context]
    .filter(Boolean) as string[];
  const { github, live } = project.links;
  const linkClass =
    "inline-flex items-center gap-1 text-accent underline underline-offset-4";

  return (
    <main className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
      <Link
        href="/projects"
        className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" />
        All projects
      </Link>

      <header className="mt-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          {project.demonstrates}
        </p>
        <h1 className="mt-4 text-balance font-serif text-[clamp(2rem,4.5vw,3.25rem)] font-medium leading-[1.1] tracking-tight">
          {project.name}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
          {project.description}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {meta.map((m) => (
            <li key={m} className={pill}>
              {m}
            </li>
          ))}
        </ul>
        {(github || live) && (
          <div className="mt-6 flex flex-wrap gap-5 text-sm">
            {live && (
              <a href={live} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Live site <ArrowUpRight className="size-3.5" />
              </a>
            )}
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer" className={linkClass}>
                GitHub <ArrowUpRight className="size-3.5" />
              </a>
            )}
          </div>
        )}
      </header>

      <div className="mt-10 border-t border-border">
        {project.image && (
          <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-md border border-border">
            <Image
              src={project.image}
              alt={`${project.name} screenshot`}
              fill
              priority
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </div>
        )}
        <Section label="Overview">
          <p className={body}>{project.overview}</p>
        </Section>

        <Section label="The problem">
          <p className={body}>{project.problem}</p>
        </Section>

        <Section label="My role">
          <p className={body}>{project.role}</p>
        </Section>

        <Section label="Key features">
          <ul className="list-disc space-y-2 pl-6 leading-[1.8] text-foreground/85 marker:text-muted sm:text-lg">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </Section>

        <Section label="Tech stack">
          <ul className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <li key={s} className={pill}>
                {s}
              </li>
            ))}
          </ul>
        </Section>

        <Section label="Write-up">
          <Writeup />
        </Section>
      </div>
    </main>
  );
}
