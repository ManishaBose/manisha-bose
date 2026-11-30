import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectRow } from "@/components/project-row";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "AI-powered tools and full-stack applications, and the engineering decisions behind them.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const years = projects.map((p) => Number(p.year));
  const first = Math.min(...years);
  const last = Math.max(...years);

  return (
    <main className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
      <header>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
          Selected work
        </p>
        <h1 className="mt-3 max-w-4xl text-balance font-serif text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.05] tracking-tight">
          Things I&apos;ve built, problems I&apos;ve{" "}
          <em className="italic text-accent">explored</em>.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          From AI-powered tools to full-stack applications, these projects
          reflect my curiosity about how software works, the problems it can
          solve, and the engineering decisions that bring it all together.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {[
            `${String(projects.length).padStart(2, "0")} projects`,
            first === last ? `${first}` : `${first} — ${last}`,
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

      <div className="mt-8 divide-y divide-border">
        {projects.map((project, i) => (
          <ProjectRow key={project.slug} project={project} index={i} />
        ))}
      </div>
    </main>
  );
}
