import { featuredProjects } from "@/data/projects";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";

export function FeaturedProjects() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
      <SectionHeading
        eyebrow="Selected work"
        title="Things I've built"
        href="/projects"
        linkLabel="View all projects"
      />
      <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-8">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
